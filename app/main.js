// DealRadar main: owns the filter state, the hash router, the watchlist
// (persisted in localStorage) and the comparison tray. Rendering lives in
// views.js; the deals themselves live in data.js.

import { DEALS, CHECKED, discountPct, savings } from './data.js';
import { homeView, dealView, watchlistView, money } from './views.js';

const WATCH_KEY = 'dealradar-watchlist';
const END_ORDER = { 'Nov 28': 0, 'Nov 29': 1, 'Nov 30': 2, 'Dec 5': 3 };

const state = {
  deals: DEALS.map((d) => ({ ...d, checked: CHECKED })),
  category: 'All',
  store: 'All stores',
  minDiscount: 0,
  sort: 'discount',
  realOnly: false,
  query: '',
  watchlist: new Set(JSON.parse(localStorage.getItem(WATCH_KEY) || '[]')),
  compare: new Set(),
  byId(id) { return this.deals.find((d) => d.id === id); },
};

function saveWatchlist() {
  localStorage.setItem(WATCH_KEY, JSON.stringify([...state.watchlist]));
}

function visibleDeals() {
  const q = state.query.trim().toLowerCase();
  let list = state.deals.filter((d) => {
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All stores' && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (state.realOnly && d.verdict === 'inflated') return false;
    if (q && !`${d.name} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    'discount': (a, b) => discountPct(b) - discountPct(a),
    'savings': (a, b) => savings(b) - savings(a),
    'price-low': (a, b) => a.price - b.price,
    'ending': (a, b) => (END_ORDER[a.ends] ?? 9) - (END_ORDER[b.ends] ?? 9),
  }[state.sort];
  return list.sort(by);
}

function renderTicker() {
  const total = state.deals.length;
  const avg = Math.round(state.deals.reduce((s, d) => s + discountPct(d), 0) / total);
  const biggest = state.deals.reduce((a, b) => (savings(b) > savings(a) ? b : a));
  const stores = new Set(state.deals.map((d) => d.store)).size;
  document.getElementById('ticker').innerHTML =
    `<span><strong>${total}</strong> deals checked ${CHECKED}</span>` +
    `<span>Average discount <strong>${avg}%</strong></span>` +
    `<span>Across <strong>${stores}</strong> stores</span>` +
    `<span class="hot">Biggest saving: ${biggest.name} — ${money(savings(biggest))} off at ${biggest.store}</span>` +
    `<span>Cyber Monday ends <strong>Nov 30</strong></span>`;
}

function renderCompareBar() {
  const bar = document.getElementById('compare-bar');
  if (state.compare.size === 0) { bar.hidden = true; bar.innerHTML = ''; return; }
  const names = [...state.compare].map((id) => state.byId(id)?.name).filter(Boolean);
  bar.hidden = false;
  bar.innerHTML = `<span>Comparing: ${names.join(' · ')}</span>
    <button class="btn" id="compare-clear">Clear</button>
    ${state.compare.size >= 2 ? '<span>See the table at the bottom of the deal list.</span>' : '<span>Pick one more to compare.</span>'}`;
  document.getElementById('compare-clear').addEventListener('click', () => {
    state.compare.clear();
    render();
  });
}

function render() {
  renderTicker();
  document.getElementById('watch-count').textContent = state.watchlist.size;
  const hash = location.hash || '#/';
  const app = document.getElementById('app');
  if (hash.startsWith('#/deal/')) {
    const deal = state.byId(hash.slice('#/deal/'.length));
    app.innerHTML = deal ? dealView(deal, state) : '<p class="empty">That deal is no longer listed.</p>';
  } else if (hash === '#/watchlist') {
    app.innerHTML = watchlistView(state);
  } else {
    app.innerHTML = homeView(visibleDeals(), state);
    wireFilters();
  }
  wireCardButtons();
  renderCompareBar();
  window.scrollTo(0, 0);
}

function wireFilters() {
  document.querySelectorAll('[data-category]').forEach((btn) => {
    btn.addEventListener('click', () => { state.category = btn.dataset.category; render(); });
  });
  const store = document.getElementById('store-filter');
  if (store) store.addEventListener('change', () => { state.store = store.value; render(); });
  const disc = document.getElementById('discount-filter');
  if (disc) disc.addEventListener('change', () => { state.minDiscount = Number(disc.value); render(); });
  const sort = document.getElementById('sort-select');
  if (sort) sort.addEventListener('change', () => { state.sort = sort.value; render(); });
  const real = document.getElementById('real-only');
  if (real) real.addEventListener('change', () => { state.realOnly = real.checked; render(); });
}

function wireCardButtons() {
  document.querySelectorAll('[data-watch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.watch;
      if (state.watchlist.has(id)) state.watchlist.delete(id); else state.watchlist.add(id);
      saveWatchlist();
      render();
    });
  });
  document.querySelectorAll('[data-compare]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.compare;
      if (state.compare.has(id)) state.compare.delete(id);
      else {
        if (state.compare.size >= 3) state.compare.delete([...state.compare][0]);
        state.compare.add(id);
      }
      render();
    });
  });
}

// Pressing "/" anywhere jumps to the search box, the way store sites do.
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
    e.preventDefault();
    document.getElementById('search').focus();
  }
});

document.getElementById('search').addEventListener('input', (e) => {
  state.query = e.target.value;
  if (location.hash !== '#/' && location.hash !== '') location.hash = '#/';
  else render();
});

window.addEventListener('hashchange', render);
render();
