// DealRadar data: every deal below was found and price-checked by the
// building agent on 2026-11-28 in the Black Friday 2026 roundups named in
// each deal's `source` field (deal roundups that name the store and the
// price they read there). Prices are US dollars. `was` is the usual/list
// price the source published beside the sale price; the discount shown on
// the site is always recomputed from these two numbers, never typed in.
//
// verdict says whether the price is really a deal, and on what evidence:
//   "new-low"  the roundups call it a record or matching-best price
//   "strong"   a deep cut on a price the product actually sells at
//   "fair"     a real but modest cut; the product is often near this price
//   "inflated" the list price is a rarely-charged MSRP, so the % flatters it

export const CHECKED = 'Nov 28, 2026';

export const CATEGORIES = [
  'TVs',
  'Audio',
  'Computing',
  'Phones & Tablets',
  'Gaming',
  'Smart Home',
  'Home & Kitchen',
  'Fashion & Beauty',
];

export const STORES = [
  'Amazon',
  'Walmart',
  'Best Buy',
  'Target',
  'Hoka',
  'Kate Spade Outlet',
];

const amz = (q) => `https://www.amazon.com/s?k=${encodeURIComponent(q)}`;
const wal = (q) => `https://www.walmart.com/search?q=${encodeURIComponent(q)}`;
const bb = (q) => `https://www.bestbuy.com/site/searchpage.jsp?st=${encodeURIComponent(q)}`;
const tgt = (q) => `https://www.target.com/s?searchTerm=${encodeURIComponent(q)}`;

export const DEALS = [
  // ---- TVs ----
  { id: 'hisense-98-qd5', name: 'Hisense 98" QD5 4K QLED TV', category: 'TVs', store: 'Best Buy', price: 799.99, was: 2499.99, url: bb('Hisense 98 QD5'), ends: 'Nov 28', source: 'The Shortcut, Best Buy doorbusters list', verdict: 'inflated', note: 'Doorbuster price is real and the lowest anywhere, but the $2,499.99 list is a launch MSRP this set rarely sold at.' },
  { id: 'lg-c6-65', name: 'LG 65" C6 OLED evo 4K TV', category: 'TVs', store: 'Best Buy', price: 1399.99, was: 2699.99, url: bb('LG C6 OLED 65'), ends: 'Nov 28', source: 'The Shortcut; Best Buy sale roundup', verdict: 'strong', note: 'Flagship OLED at 48% off list; roundups flag it as the premium TV pick of the sale.' },
  { id: 'tcl-65-fire', name: 'TCL 65" 4K UHD Fire TV', category: 'TVs', store: 'Best Buy', price: 229.99, was: 469.99, url: bb('TCL 65 4K Fire TV'), ends: 'Nov 28', source: 'BeeBulletin checked-deals table (Best Buy release)', verdict: 'strong', note: '$240 off and the cheapest 65" big-brand set in the checked tables.' },
  { id: 'hisense-65-h5r1', name: 'Hisense 65" H5R1 4K Roku TV', category: 'TVs', store: 'Walmart', price: 228.00, was: 398.00, url: wal('Hisense 65 H5R1 Roku TV'), ends: 'Nov 29', source: 'Benzinga Black Friday tech deals', verdict: 'strong', note: 'Undercuts the Best Buy TCL by $2 at the same size; a genuine budget doorbuster.' },
  { id: 'insignia-55-f50', name: 'Insignia 55" F50 Series 4K Fire TV', category: 'TVs', store: 'Best Buy', price: 169.99, was: 349.99, url: bb('Insignia 55 F50 Fire TV'), ends: 'Nov 28', source: 'Best Buy Black Friday top-21 roundup', verdict: 'strong', note: '51% off a store-brand set whose list price is its normal shelf price.' },
  // ---- Audio ----
  { id: 'airpods-pro-3-walmart', name: 'Apple AirPods Pro 3', category: 'Audio', store: 'Walmart', price: 149.00, was: 249.00, url: wal('AirPods Pro 3'), ends: 'Nov 29', source: 'The Shortcut, Walmart picks', verdict: 'new-low', note: 'Matches the lowest price any major store has shown for the Pro 3 this year.' },
  { id: 'airpods-pro-3-amazon', name: 'Apple AirPods Pro 3', category: 'Audio', store: 'Amazon', price: 149.00, was: 249.00, url: amz('AirPods Pro 3'), ends: 'Nov 30', source: 'The Shortcut, Amazon picks', verdict: 'new-low', note: 'Same $149 as Walmart; some roundups read $179 earlier in the week, so the price dropped again.' },
  { id: 'airpods-pro-3-target', name: 'Apple AirPods Pro 3', category: 'Audio', store: 'Target', price: 149.99, was: 249.99, url: tgt('AirPods Pro 3'), ends: 'Nov 29', source: 'Benzinga Black Friday tech deals', verdict: 'new-low', note: '99 cents more than Walmart and Amazon — only worth it with a Target Circle offer stacked.' },
  { id: 'sony-xm5', name: 'Sony WH-1000XM5 Wireless Headphones', category: 'Audio', store: 'Best Buy', price: 169.99, was: 398.00, url: bb('Sony WH-1000XM5'), ends: 'Nov 28', source: 'The Shortcut; Benzinga tech deals', verdict: 'new-low', note: '$229 off and repeatedly called a record low for the XM5 in this sale.' },
  { id: 'beats-studio-pro', name: 'Beats Studio Pro Headphones', category: 'Audio', store: 'Walmart', price: 99.00, was: 299.00, url: wal('Beats Studio Pro'), ends: 'Nov 29', source: 'The Shortcut, Walmart picks; Benzinga', verdict: 'strong', note: '67% off list; the Studio Pro street price is usually $199+, so $99 is a real cut.' },
  { id: 'beats-solo-4', name: 'Beats Solo 4 Headphones', category: 'Audio', store: 'Target', price: 79.99, was: 199.99, url: tgt('Beats Solo 4'), ends: 'Nov 29', source: 'Benzinga Black Friday tech deals', verdict: 'strong', note: '60% off; Solo 4 commonly sells at $129.99 outside sales, so this beats the street price too.' },
  { id: 'bose-qc', name: 'Bose QuietComfort Headphones', category: 'Audio', store: 'Amazon', price: 169.00, was: 359.00, url: amz('Bose QuietComfort Headphones'), ends: 'Nov 30', source: 'Neeshu Black Friday roundup (Amazon)', verdict: 'strong', note: '53% off list and $30 under the $199 some trackers read earlier in the week.' },
  // ---- Computing ----
  { id: 'macbook-air-m5', name: 'Apple MacBook Air 13" (M5, 16GB/512GB)', category: 'Computing', store: 'Amazon', price: 1049.00, was: 1299.00, url: amz('MacBook Air M5 13'), ends: 'Nov 30', source: 'Benzinga; Neeshu roundup', verdict: 'strong', note: '$250 off the current model — the standard "buy it now" MacBook price for this sale.' },
  { id: 'hp-omnibook-5', name: 'HP OmniBook 5 14" OLED Touch Laptop', category: 'Computing', store: 'Best Buy', price: 449.99, was: 799.99, url: bb('HP OmniBook 5 14 OLED'), ends: 'Nov 28', source: 'Benzinga tech deals; Neeshu roundup', verdict: 'strong', note: '$350 off an OLED laptop under $450 — the value laptop pick in several roundups.' },
  { id: 'macbook-neo', name: 'Apple MacBook Neo 13" (256GB)', category: 'Computing', store: 'Amazon', price: 599.99, was: 699.99, url: amz('MacBook Neo'), ends: 'Nov 30', source: 'Benzinga tech deals', verdict: 'fair', note: 'Only 14% off a budget model that is new this year; a real cut, not a headline one.' },
  { id: 'samsung-9100-pro', name: 'Samsung 9100 Pro 2TB PCIe 5.0 SSD', category: 'Computing', store: 'Amazon', price: 349.99, was: 679.97, url: amz('Samsung 9100 Pro 2TB'), ends: 'Nov 30', source: 'Benzinga; PC Guide live deals', verdict: 'strong', note: '49% off list; flagship Gen5 drive at a Gen4 price.' },
  // ---- Phones & Tablets ----
  { id: 'galaxy-s26-ultra', name: 'Samsung Galaxy S26 Ultra 256GB', category: 'Phones & Tablets', store: 'Amazon', price: 949.99, was: 1399.99, url: amz('Galaxy S26 Ultra'), ends: 'Nov 30', source: 'The Shortcut, Amazon picks; PC Guide', verdict: 'strong', note: '$450 off the unlocked flagship with no trade-in required.' },
  { id: 'iphone-air', name: 'Apple iPhone Air', category: 'Phones & Tablets', store: 'Best Buy', price: 799.00, was: 1099.00, url: bb('iPhone Air'), ends: 'Nov 28', source: 'The Shortcut, Best Buy picks', verdict: 'strong', note: '$300 off a phone released this autumn — unusually deep for a current iPhone.' },
  { id: 'ipad-a16', name: 'Apple iPad 11" (A16)', category: 'Phones & Tablets', store: 'Target', price: 379.99, was: 449.99, url: tgt('iPad A16'), ends: 'Nov 29', source: 'The Shortcut, Target picks', verdict: 'fair', note: '$70 off the entry iPad; matches what Amazon showed earlier in the week.' },
  { id: 'kindle-paperwhite', name: 'Amazon Kindle Paperwhite', category: 'Phones & Tablets', store: 'Target', price: 129.99, was: 199.99, url: tgt('Kindle Paperwhite'), ends: 'Nov 29', source: 'Benzinga Black Friday tech deals', verdict: 'strong', note: '$70 off; note this is Target selling Amazon\'s reader at Amazon\'s own sale price.' },
  // ---- Gaming ----
  { id: 'switch-2-bundle', name: 'Nintendo Switch 2 + Mario Kart World Bundle', category: 'Gaming', store: 'Walmart', price: 499.00, was: 549.99, url: wal('Switch 2 Mario Kart World bundle'), ends: 'Dec 5', source: 'The Shortcut; Benzinga', verdict: 'fair', note: 'Only 9% off, but the bundle itself is the discount: the game alone sells for $79.99.' },
  { id: 'quest-3s', name: 'Meta Quest 3S 128GB', category: 'Gaming', store: 'Walmart', price: 297.00, was: 349.99, url: wal('Meta Quest 3S 128GB'), ends: 'Nov 29', source: 'The Shortcut, Walmart picks', verdict: 'fair', note: '15% off the entry VR headset; its street price already dips to $299 in ordinary sales.' },
  { id: 'dualsense', name: 'PlayStation DualSense Controller', category: 'Gaming', store: 'Walmart', price: 54.00, was: 74.99, url: wal('DualSense controller'), ends: 'Nov 29', source: 'The Shortcut, Walmart picks', verdict: 'strong', note: 'The standard sale price is $59.99+; $54 is the lowest the roundups read this week.' },
  { id: 'dualsense-edge', name: 'PlayStation DualSense Edge Controller', category: 'Gaming', store: 'Amazon', price: 169.00, was: 199.99, url: amz('DualSense Edge'), ends: 'Nov 30', source: 'The Shortcut, Amazon picks', verdict: 'fair', note: 'The pro controller rarely drops; 15% off is its typical sale depth.' },
  { id: 'nba-2k27', name: 'NBA 2K27 (PS5)', category: 'Gaming', store: 'Target', price: 29.99, was: 67.99, url: tgt('NBA 2K27 PS5'), ends: 'Nov 29', source: 'Benzinga Black Friday tech deals', verdict: 'strong', note: '56% off a current-season sports title two months after launch.' },
  // ---- Smart Home ----
  { id: 'fire-tv-stick-4k', name: 'Amazon Fire TV Stick 4K', category: 'Smart Home', store: 'Amazon', price: 19.99, was: 59.99, url: amz('Fire TV Stick 4K'), ends: 'Nov 30', source: 'The Shortcut; Pete Matheson BF picks', verdict: 'new-low', note: '67% off and the joint-cheapest the stick has ever been, per the trackers.' },
  { id: 'ring-doorbell-2k', name: 'Ring Battery Doorbell 2K', category: 'Smart Home', store: 'Amazon', price: 39.99, was: 99.99, url: amz('Ring Battery Doorbell 2K'), ends: 'Nov 30', source: 'Yahoo Shopping roundup; Pete Matheson', verdict: 'new-low', note: '60% off the newest model, called its best price of 2026 by the roundups.' },
  { id: 'echo-studio', name: 'Amazon Echo Studio', category: 'Smart Home', store: 'Amazon', price: 159.99, was: 219.99, url: amz('Echo Studio'), ends: 'Nov 30', source: 'The Shortcut, Amazon picks', verdict: 'fair', note: '27% off; the Studio hits $169.99 in most Amazon events, so this is a little better than routine.' },
  // ---- Home & Kitchen ----
  { id: 'dyson-v9', name: 'Dyson V9 Motorbar Cordless Vacuum', category: 'Home & Kitchen', store: 'Walmart', price: 270.00, was: 600.00, url: wal('Dyson V9 Motorbar'), ends: 'Nov 29', source: 'Yahoo Shopping roundup (Walmart)', verdict: 'inflated', note: '$270 is a good price, but the $600 "was" is Dyson\'s top MSRP; the V9 usually sells near $399.' },
  { id: 'ninja-flip', name: 'Ninja Flip Toaster Oven & Air Fryer', category: 'Home & Kitchen', store: 'Amazon', price: 140.00, was: 250.00, url: amz('Ninja Flip Toaster Oven'), ends: 'Nov 30', source: 'Yahoo Shopping roundup (Amazon)', verdict: 'strong', note: '$110 off; some reads showed $150 earlier in the week, so the price improved.' },
  { id: 'keurig-k-express', name: 'Keurig K-Express Coffee Maker', category: 'Home & Kitchen', store: 'Amazon', price: 59.00, was: 89.00, url: amz('Keurig K-Express'), ends: 'Nov 30', source: 'Neeshu Black Friday roundup (Amazon)', verdict: 'fair', note: '34% off a small coffee maker that is discounted most months of the year.' },
  { id: 'crockpot-7qt', name: 'Crock-Pot 7-Quart Slow Cooker', category: 'Home & Kitchen', store: 'Walmart', price: 32.00, was: 80.00, url: wal('Crock-Pot 7 quart slow cooker'), ends: 'Nov 29', source: 'The Gadgets Central BF roundup (Walmart)', verdict: 'strong', note: '60% off and under every other store\'s Black Friday price for the 7-quart size.' },
  { id: 'roomba-105', name: 'iRobot Roomba 105 Vac Robot Vacuum & Mop', category: 'Home & Kitchen', store: 'Amazon', price: 169.00, was: 320.00, url: amz('Roomba 105'), ends: 'Nov 30', source: 'Yahoo Shopping roundup table (Amazon)', verdict: 'strong', note: '47% off list, and the roundups list it among the year\'s lowest robot-vacuum prices.' },
  { id: 'shark-powerdetect', name: 'Shark PowerDetect Speed Cordless Vacuum', category: 'Home & Kitchen', store: 'Best Buy', price: 199.99, was: 499.99, url: bb('Shark PowerDetect Speed'), ends: 'Nov 28', source: 'Neeshu Black Friday roundup (Best Buy)', verdict: 'strong', note: '$300 off — the deepest vacuum cut Best Buy is advertising this year.' },
  { id: 'beckham-pillows', name: 'Beckham Hotel Collection Pillows, Set of 2', category: 'Home & Kitchen', store: 'Amazon', price: 33.00, was: 54.99, url: amz('Beckham Hotel Collection pillows'), ends: 'Nov 30', source: 'The Gadgets Central; Amazon BF daily deals', verdict: 'fair', note: '40% off, but these pillows are on some discount almost every week of the year.' },
  // ---- Fashion & Beauty ----
  { id: 'kate-spade-wristlet', name: 'Kate Spade Lucy Wristlet', category: 'Fashion & Beauty', store: 'Kate Spade Outlet', price: 29.00, was: 139.00, url: 'https://www.katespadeoutlet.com/', ends: 'Nov 30', source: 'Yahoo Shopping roundup (Kate Spade Outlet)', verdict: 'inflated', note: '79% off sounds huge, but outlet list prices are set for outlet discounting; $29 is still cheap for the brand.' },
  { id: 'mk-crossbody', name: 'Michael Kors East West Chain Crossbody Bag', category: 'Fashion & Beauty', store: 'Walmart', price: 65.00, was: 278.00, url: wal('Michael Kors East West crossbody'), ends: 'Nov 29', source: 'Yahoo Shopping roundup (Walmart)', verdict: 'inflated', note: '77% off a department-store MSRP; the bag sells through Walmart\'s marketplace, so check the seller before buying.' },
  { id: 'hoka-kawana-3', name: 'Hoka Women\'s Kawana 3 Sneakers', category: 'Fashion & Beauty', store: 'Hoka', price: 84.00, was: 140.00, url: 'https://www.hoka.com/en/us/womens-kawana-3/', ends: 'Nov 30', source: 'The Gadgets Central BF roundup (Hoka)', verdict: 'strong', note: '40% off direct from Hoka on a current model — brand-direct shoe sales this deep are rare.' },
  { id: 'hanes-hoodie', name: 'Hanes EcoSmart Zip-Up Hoodie', category: 'Fashion & Beauty', store: 'Walmart', price: 12.00, was: 28.00, url: wal('Hanes EcoSmart zip hoodie'), ends: 'Nov 29', source: 'Yahoo Shopping roundup (Walmart)', verdict: 'strong', note: '57% off in select colors; at $12 it is priced like a clearance item, not a sale item.' },
  { id: 'shark-flexstyle', name: 'Shark FlexStyle Air Styling & Drying System', category: 'Fashion & Beauty', store: 'Amazon', price: 230.00, was: 399.99, url: amz('Shark FlexStyle'), ends: 'Nov 30', source: 'Amazon Black Friday beauty deals roundup', verdict: 'strong', note: '43% off — matches the deepest FlexStyle discount the roundups have tracked this year.' },
  { id: 'dyson-supersonic', name: 'Dyson Supersonic Nural Hair Dryer', category: 'Fashion & Beauty', store: 'Amazon', price: 349.00, was: 449.99, url: amz('Dyson Supersonic Nural'), ends: 'Nov 30', source: 'FOX reader BF roundup (Amazon)', verdict: 'fair', note: '22% off; Dyson hair tools seldom go past 25% off, so this is near their ceiling.' },
  { id: 'medicube-booster', name: 'medicube Booster Pro X2 7-in-1 Skincare Device', category: 'Fashion & Beauty', store: 'Amazon', price: 149.00, was: 249.99, url: amz('medicube Booster Pro X2'), ends: 'Nov 30', source: 'Amazon Black Friday beauty deals roundup', verdict: 'fair', note: '40% off list; K-beauty devices are promoted so often that the list price is soft.' },
];

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savings(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export const VERDICTS = {
  'new-low': { label: 'New low', hint: 'Record or matching-best price in the roundups' },
  'strong': { label: 'Strong deal', hint: 'Deep cut on a price it really sells at' },
  'fair': { label: 'Fair', hint: 'A real but modest or routine cut' },
  'inflated': { label: 'Inflated list', hint: 'The % flatters it — list price is rarely charged' },
};
