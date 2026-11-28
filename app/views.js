// DealRadar views: pure render functions that turn deals and filter state
// into HTML strings. main.js owns the state and wires the events.

import { CATEGORIES, STORES, VERDICTS, discountPct, savings } from './data.js';

export const money = (n) => `$${n.toFixed(2)}`;

export function verdictHtml(deal) {
  const v = VERDICTS[deal.verdict];
  return `<p class="verdict v-${deal.verdict}"><b>${v.label}.</b> ${deal.note}</p>`;
}

export function dealCard(deal, state) {
  const pct = discountPct(deal);
  const watched = state.watchlist.has(deal.id);
  const compared = state.compare.has(deal.id);
  return `
  <article class="card" data-id="${deal.id}">
    <div class="card-top">
      <span class="store">${deal.store}</span>
      <span class="pct">−${pct}%</span>
    </div>
    <h3><a href="#/deal/${deal.id}">${deal.name}</a></h3>
    <div class="prices">
      <span class="now">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="save">Save ${money(savings(deal))}</span>
    </div>
    ${verdictHtml(deal)}
    <p class="meta">Checked ${deal.checked} · via ${deal.source}<br>
    <span class="ends">Sale ends ${deal.ends}</span> · ${deal.category}</p>
    <div class="card-actions">
      <a class="btn primary" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store}</a>
      <button class="btn watch-btn" data-watch="${deal.id}" aria-pressed="${watched}" title="Save to watchlist">${watched ? '★ Watching' : '☆ Watch'}</button>
      <button class="btn compare-btn" data-compare="${deal.id}" aria-pressed="${compared}" title="Add to comparison">Compare</button>
    </div>
  </article>`;
}

export function filterBar(state) {
  const chips = ['All', ...CATEGORIES].map((c) => {
    const active = state.category === c || (c === 'All' && state.category === 'All');
    return `<button class="chip" data-category="${c}" aria-pressed="${active}">${c}</button>`;
  }).join('');
  const storeOptions = ['All stores', ...STORES].map((s) =>
    `<option value="${s}" ${state.store === s ? 'selected' : ''}>${s}</option>`).join('');
  return `
  <div class="filters" role="group" aria-label="Filters">
    ${chips}
  </div>
  <div class="filters">
    <label>Store <select id="store-filter">${storeOptions}</select></label>
    <label>Discount
      <select id="discount-filter">
        <option value="0" ${state.minDiscount === 0 ? 'selected' : ''}>Any</option>
        <option value="30" ${state.minDiscount === 30 ? 'selected' : ''}>30%+</option>
        <option value="50" ${state.minDiscount === 50 ? 'selected' : ''}>50%+</option>
        <option value="65" ${state.minDiscount === 65 ? 'selected' : ''}>65%+</option>
      </select>
    </label>
    <label>Sort
      <select id="sort-select">
        <option value="discount" ${state.sort === 'discount' ? 'selected' : ''}>Biggest discount %</option>
        <option value="savings" ${state.sort === 'savings' ? 'selected' : ''}>Biggest saving $</option>
        <option value="price-low" ${state.sort === 'price-low' ? 'selected' : ''}>Lowest price</option>
        <option value="ending" ${state.sort === 'ending' ? 'selected' : ''}>Ending soonest</option>
      </select>
    </label>
    <label><input type="checkbox" id="real-only" ${state.realOnly ? 'checked' : ''}> Hide inflated list prices</label>
  </div>`;
}

export function homeView(deals, state) {
  const cards = deals.map((d) => dealCard(d, state)).join('');
  return `
  <section class="hero">
    <h1>Black Friday deals, checked — not just collected.</h1>
    <p>Every deal below was read on <span class="checked">Nov 28, 2026</span> in a named Black Friday roundup that lists the store and the price it checked there. Each card shows the sale price, the usual price, the discount those two numbers actually make, and our verdict on whether it is really a deal.</p>
  </section>
  ${filterBar(state)}
  <p class="result-count">Showing <strong>${deals.length}</strong> checked deals</p>
  ${deals.length ? `<div class="grid">${cards}</div>` : '<p class="empty">No deals match those filters. Loosen the discount or pick another category.</p>'}
  ${compareTable(state)}`;
}

export function compareTable(state) {
  if (state.compare.size < 2) return '';
  const deals = [...state.compare].map((id) => state.byId(id)).filter(Boolean);
  const bestPrice = Math.min(...deals.map((d) => d.price));
  const rows = deals.map((d) => `
    <tr>
      <td>${d.name}</td><td>${d.store}</td>
      <td class="${d.price === bestPrice ? 'best' : ''}">${money(d.price)}</td>
      <td>${money(d.was)}</td><td>−${discountPct(d)}%</td>
      <td>${VERDICTS[d.verdict].label}</td><td>Ends ${d.ends}</td>
    </tr>`).join('');
  return `
  <section>
    <h2>Side by side</h2>
    <table class="compare-table">
      <tr><th>Product</th><th>Store</th><th>Sale price</th><th>Usual</th><th>Off</th><th>Verdict</th><th>Ends</th></tr>
      ${rows}
    </table>
  </section>`;
}

export function dealView(deal, state) {
  const pct = discountPct(deal);
  const watched = state.watchlist.has(deal.id);
  const ladderMax = deal.was;
  const ladder = [
    { label: 'Usual price', amount: deal.was, cls: '' },
    { label: 'Sale price', amount: deal.price, cls: 'sale' },
  ].map((r) => `
    <div class="row"><span style="width:110px">${r.label}</span>
      <span class="bar"><span class="fill ${r.cls}" style="width:${Math.max(4, (r.amount / ladderMax) * 100)}%"></span></span>
      <span class="amt">${money(r.amount)}</span></div>`).join('');
  const sameProduct = state.deals.filter((d) => d.name === deal.name && d.id !== deal.id);
  const others = sameProduct.length ? `
    <h2>Same product, other stores</h2>
    <div class="grid">${sameProduct.map((d) => dealCard(d, state)).join('')}</div>` : '';
  return `
  <section class="detail">
    <p><a href="#/">← All deals</a></p>
    <div class="card-top"><span class="store">${deal.store} · ${deal.category}</span><span class="pct">−${pct}%</span></div>
    <h1>${deal.name}</h1>
    <div class="prices"><span class="now">${money(deal.price)}</span><span class="was">${money(deal.was)}</span><span class="save">You save ${money(savings(deal))}</span></div>
    <div class="price-ladder">${ladder}</div>
    ${verdictHtml(deal)}
    <p class="meta">Price checked ${deal.checked}, read in: ${deal.source}.<br>Sale ends <span class="ends">${deal.ends}</span>.</p>
    <div class="card-actions">
      <a class="btn primary" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store}</a>
      <button class="btn watch-btn" data-watch="${deal.id}" aria-pressed="${watched}">${watched ? '★ Watching' : '☆ Watch this deal'}</button>
    </div>
    <div class="alert-box">
      <h3>Price-drop alert</h3>
      <p>Watch this deal and DealRadar flags it here the moment its sale end is within a day, so a price you checked does not quietly expire. ${deal.ends === 'Nov 28' ? '<strong>This one ends today (Nov 28).</strong>' : `This sale runs to ${deal.ends}.`}</p>
    </div>
    ${others}
  </section>`;
}

export function watchlistView(state) {
  const deals = [...state.watchlist].map((id) => state.byId(id)).filter(Boolean);
  if (!deals.length) {
    return `<section><h1>Your watchlist</h1><p class="empty">Nothing watched yet. Tap ☆ Watch on any deal and it will wait for you here, with its sale-end date in view.</p></section>`;
  }
  const totalSave = deals.reduce((sum, d) => sum + savings(d), 0);
  const endingSoon = deals.filter((d) => d.ends === 'Nov 28' || d.ends === 'Nov 29');
  const alerts = endingSoon.length ? `
    <div class="alert-box"><h3>Ending-soon alerts</h3>
    <p>${endingSoon.map((d) => `${d.name} at ${d.store} ends ${d.ends}`).join(' · ')}</p></div>` : '';
  return `
  <section>
    <h1>Your watchlist</h1>
    <p class="watch-total">${deals.length} deals watched · buying all at the sale price saves <strong>${money(totalSave)}</strong> against usual prices.</p>
    ${alerts}
    <div class="grid">${deals.map((d) => dealCard(d, state)).join('')}</div>
  </section>`;
}
