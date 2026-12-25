{
const IMG = Object.fromEntries(['javed', 'rizwan', 'zubair', 'rifakat', 'sonali', 'sonia', 'hero', 'spa', 'dry', 'bride'].map(k => [k, `img/${k}.jpg`]));
const LOGO = {white: 'img/logo-white.png', black: 'img/logo-black.png'};
/* Services and prices: javedrizwan.com/menu, read 24 Dec 2026. Durations are assumptions.
   name | price (S/M/L with slashes, + means onwards) | minutes | note */
const MENU = {
m: {
hair: ['Hair', `Hair Cut|450|30|Classic
Kids' Haircut|300|30|Below ten years
Shampoo, Condition & Blow-Dry|500|30`],
beard: ['Beard', `Beard Trim|300|20
Beard Styling|400|25
Moustache Colouring|200|15
Beard Colouring|500|25`],
colour: ['Colour', `Global Colouring|1200/1500|75
Global Colouring, Non-Ammonia|1500/2000|75
Fashion Colouring, six streaks|1200/1800|60|₹200 or ₹300 a streak, minimum six`],
style: ['Styling', `Ironing|700|30
Curly Styling|1000|45
Hair Straightening|2000/2500|90
Cysteine Complex|3000/4500|120`],
spa: ['Hair spa', `Coco Nourisher Head Massage|600|20
Olive Massager Head Massage|600|20
Almond Exotica Head Massage|600|20
Menthol Head Oil Massage|700|20
Hair Spa|1000/1200/1500|45
Scalp Rebalancing Scrub|1000|40
Dandruff Treatment|1500|45
Inner Spa|1500|45|Deep hydration, fibre by fibre`],
face: ['Facials', '*face'],
hand: ['Hand & foot', `Manicure, Aroma|1000|40
Manicure, Spa|1500|50
Manicure, Crystal|2000|55
Manicure, Ice Cream|3000|60
Pedicure, Regular|1000|40
Pedicure, Aroma|1200|45
Pedicure, Spa|2000|55
Pedicure, Crystal|2500|60
Pedicure, Ice Cream|3500|60
Foot Massage, Oil|800|30
Foot Massage, Cream|1200|30
Signature Spa|2000|60
JR Special Foot Reflexology|4000|60`],
beauty: ['De-tan & party', `De-tan, Neck|400|15
De-tan, Face|400|20
De-tan, Hand|1000|30
De-tan, Feet|500|20
Party Hair Setting|1000|30
Party Make-Up|4000|60`],
},
w: {
hair: ['Hair', `Regular Cut|900|45|Includes shampoo, conditioner and blast dry
Change of Style|1500|60|Re-shape, special shampoo, blow-dry
Weekday Kids' Haircut|500|30|Below ten years
Weekend Kids' Haircut|700|30|Below ten years`],
colour: ['Colour', `Root Touch-up, Regular|1500+|75
Root Touch-up, Premium|2000+|75
Premium Hair Colouring|2000+|90
Global Colour|2500/3000/4000|120
Premium Non-Ammonia Colour|4000/5000/6000|120
Fashion Pre-Lightened|3000|120
Advanced Streaks, six|2400|120|₹400 a streak, minimum six
Crazy Colour Streaks, six|4200|120|₹700 a streak, minimum six`],
style: ['Treatments', `Roller Setting|900|45
Crimping|1000|45
Ironing|700/900/1100|40
Smoothening|4000/5500/7000|150
Perming|5000/7000/10000|150
Relaxing|5000/6000/7500|150
Cysteine Complex|6000/8000/12000|150
Softening|7000/-/9000|150
Keratin|7000+|180
Anti-Frizz Therapy|7000+|150
Botox|8000+|150
Nano Plastia|8000+|180`],
spa: ['Hair spa', `Inner Spa|1500|45|Deep hydration, fibre by fibre
Scalp Rebalancing Scrub|1500|45
Dandruff Treatment|1500|45
Signature Spa|1500/1800/2000|60
Coco Nurture Head Massage|1000|25
Menthol Cooler Head Massage|1000|25
Olive Massager Head Massage|1000|25
Almond Exotica Head Massage|1000|25
Coconut Oil Head Massage|1000|25`],
face: ['Facials', '*face'],
beauty: ['Beauty', `Threading, Eyebrows|50|10
Threading, Upper Lip|50|10
Threading, Chin|50|10
Threading, Forehead|50|10
Threading, Cheek|50|10
Threading, Sides|200|10
Threading, Full Face|300|20
Waxing, Full Face|500|25
Waxing, Sides|300|15
Waxing, Under Arms|300|15
Waxing, Half Arms|600|25
Waxing, Full Arms|800|35
Waxing, Full Back|1500|40
Waxing, Stomach|800|25
Waxing, Half Legs|800|30
Waxing, Full Legs|1200|45
Waxing, Lower or Upper Back|800|25
Waxing, Full Body|7000|120
De-tan, Full Face|400|20
De-tan, Neck|400|15
De-tan, Under Arms|300|15
De-tan, Half Arms|600|25
De-tan, Full Arms|1000|30
De-tan, Full Back|1000|30
De-tan, Stomach|500|20
De-tan, Half Legs|1200|30
De-tan, Full Legs|2000|45
De-tan, Lower or Upper Back|800|25
De-tan, Feet|500|20
De-tan, Full Body|5000|90`],
hand: ['Hand & foot', `Manicure, Aroma|1000|40
Manicure, French|1300|45
Manicure, Spa|1500|50
Manicure, Crystal|2000|55
Manicure, Ice Cream|3000|60
Pedicure, Regular|1000|40
Pedicure, Aroma|1200|45
Pedicure, French|1500|45
Pedicure, Spa|2000|55
Pedicure, Crystal|2500|60
Pedicure, Ice Cream|3500|60
Foot Massage, Oil|800|30
Foot Massage, Cream|1200|30
JR Special Foot Reflexology|4000|60`],
makeup: ['Make-up', `Saree Draping|500|30
Hairdo|1000/1500/2000|60
Engagement Make-Up|5000|90
Trial Hairdo|900|45|Rehearse the silhouette
Trial Make-Up|2000|60|Confirm the palette
Bridal Make-Up|8000|90|Face make-up only
Bridal Make-Up, Full|15000|150|Face, saree draping, hairdo`],
},
face: `Cleanup|1000|40
Under-Eye Treatment|1000|30
Herbal|1500|50
Aroma Skin Lightening|1600|50
Pearl|2200|60
Skin Brightening|2500|60
Fairness|2500|60
Anti-Acne|2500|60
Skin Lightening, Advanced|2800|60
Anti-Ageing|3000|60
Gold|3500|60
Vitamin-C|3500|60
Platinum|3500|60
Glow N White|3500|60
Oxygen O3+|4000|60
Hydrafacial|4000|75
JR Luxury Facial|5000|75`
};
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const SVC = {}, CATS = {m: [], w: []};
for (const g of ['m', 'w']) for (const cat in MENU[g]) {
  const [label, src] = MENU[g][cat], ids = [];
  for (const line of (src === '*face' ? MENU.face : src).split('\n')) {
    const [n, p, m, note = ''] = line.split('|'), id = g + ':' + slug(n);
    const ps = p.replace('+', '').split('/').map(x => x === '-' ? null : +x);
    SVC[id] = {id, g, cat, n, ps, from: p.endsWith('+'), m: +m, note, lens: ps.length === 2 ? ['Short', 'Medium'] : ps.length === 3 ? ['Short', 'Medium', 'Long'] : null};
    ids.push(id);
  }
  CATS[g].push({cat, label, ids});
}
/* A cut or trim by a founder has its own price on the menu */
const FOUNDER = {'m:hair-cut': {javed: 700, rizwan: 700}, 'w:regular-cut': {javed: 2000}, 'm:beard-trim': {rizwan: 500}};

const HAIR = ['hair', 'beard', 'colour', 'style', 'spa'];
const STAFF = {
javed: {n: 'Javed', role: 'Founder, master stylist', does: 'Signature cuts and styling', grp: 'H', cats: ['hair', 'beard', 'style', 'spa'], founder: 1, inn: '10:05'},
rizwan: {n: 'Rizwan', role: 'Founder, colour and craft', does: 'Colour, balayage and correction', grp: 'H', cats: HAIR, founder: 1, inn: '9:50'},
zubair: {n: 'Zubair', role: 'Senior hairstylist', does: 'Cuts, styling and grooming', grp: 'H', cats: ['hair', 'beard', 'style', 'spa'], inn: '9:46'},
rifakat: {n: 'Rifakat', role: 'Senior hairstylist', does: 'Cuts, colour and finish', grp: 'H', cats: HAIR, inn: '9:52'},
sonali: {n: 'Sonali', role: 'Senior beautician', does: 'Facials, skin and beauty', grp: 'S', cats: ['face', 'beauty', 'hand', 'makeup'], inn: '9:41'},
sonia: {n: 'Sonia', role: 'Beautician', does: 'Beauty and skincare', grp: 'S', cats: ['face', 'beauty', 'hand'], inn: '9:58'},
};
const SK = Object.keys(STAFF);
/* start minute, service, length, client */
const DAYBOOK = {
javed: [[630, 'm:hair-cut', 0, 'Vivek S'], [690, 'w:regular-cut', 0, 'Nimisha R'], [870, 'w:regular-cut', 0, 'Sara T'], [1020, 'm:hair-cut', 0, 'Joseph K']],
rizwan: [[600, 'w:global-colour', 1, 'Gayathri V'], [780, 'w:root-touch-up-regular', 0, 'Reshma K'], [900, 'w:advanced-streaks-six', 0, 'Tara M'], [1080, 'm:beard-trim', 0, 'Hari P']],
zubair: [[600, 'm:hair-cut', 0, 'Manu G'], [660, 'm:hair-cut', 0, 'Faisal A'], [750, 'm:hair-spa', 1, 'Deepak N'], [885, 'm:hair-cut', 0, 'Rohit J'], [1080, 'm:beard-styling', 0, 'Sanjay B']],
rifakat: [[630, 'w:keratin', 0, 'Lakshmi P'], [870, 'm:hair-cut', 0, 'Ajay C'], [1005, 'w:root-touch-up-premium', 0, 'Neethu S']],
sonali: [[600, 'w:hydrafacial', 0, 'Parvathy M'], [720, 'w:cleanup', 0, 'Anu J'], [840, 'w:gold', 0, 'Maria F'], [990, 'w:vitamin-c', 0, 'Devika L']],
sonia: [[630, 'w:pedicure-spa', 0, 'Asha D'], [720, 'w:waxing-full-arms', 0, 'Riya B'], [810, 'w:manicure-aroma', 0, 'Keerthi U'], [915, 'w:threading-full-face', 0, 'Jisha O'], [1020, 'w:pedicure-aroma', 0, 'Beena C']],
};
/* Real products. Prices, stock and suppliers are samples. Photo credits: CREDITS.md */
const PRODUCTS = [
{id: 'olaplex4', n: 'Olaplex No. 4 Bond Maintenance Shampoo', p: 2950, stock: 11, low: 6, v: 1},
{id: 'elixir', n: 'Kérastase Elixir Ultime Le Bain', p: 3100, stock: 9, low: 5, v: 0},
{id: 'moshampoo', n: 'Moroccanoil Hydrating Shampoo', p: 2450, stock: 14, low: 5, v: 0},
{id: 'mocond', n: 'Moroccanoil Moisture Repair Conditioner', p: 2550, stock: 8, low: 4, v: 0},
{id: 'momask', n: 'Moroccanoil Restorative Hair Mask', p: 3350, stock: 4, low: 5, v: 0},
{id: 'genesis', n: 'Kérastase Genesis Défense Thermique', p: 3600, stock: 7, low: 4, v: 1},
{id: 'beardoil', n: 'Percy Nobleman Beard Conditioning Oil', p: 1650, stock: 6, low: 5, v: 1},
{id: 'cfirma', n: 'Drunk Elephant C‑Firma Day Serum', p: 6800, stock: 5, low: 4, v: 2}];
const VENDORS = ['Travancore Oils', 'Southline Salon Supply', 'Kowdiar Skin Traders'];
const CAFE = [
{id: 'filter', g: 'Coffee', n: 'Filter coffee', p: 90}, {id: 'espresso', g: 'Coffee', n: 'Espresso', p: 110}, {id: 'capp', g: 'Coffee', n: 'Cappuccino', p: 140}, {id: 'iced', g: 'Coffee', n: 'Iced black coffee', p: 150}, {id: 'latte', g: 'Coffee', n: 'Iced latte', p: 180},
{id: 'chai', g: 'Tea and coolers', n: 'Masala chai', p: 70}, {id: 'mint', g: 'Tea and coolers', n: 'Mint tea', p: 80}, {id: 'lime', g: 'Tea and coolers', n: 'Fresh lime soda', p: 80},
{id: 'club', g: 'Sandwiches', n: 'Club sandwich', p: 260}, {id: 'garden', g: 'Sandwiches', n: 'Garden salad sandwich', p: 210}, {id: 'grilled', g: 'Sandwiches', n: 'Grilled cheese sandwich', p: 190},
{id: 'croissant', g: 'Bakes', n: 'Butter croissant', p: 150}, {id: 'bread', g: 'Bakes', n: 'Banana bread', p: 120}, {id: 'cookie', g: 'Bakes', n: 'Oatmeal cookies', p: 90}];
const PACKS = {
w: [['The Classic', 'from ₹25,000', 'Bridal make-up, Oxygen Glow facial, threading, de-tan, waxing, head massage, aroma manicure and pedicure'],
['The Premium', 'from ₹38,000', 'Bridal make-up, body massage, Advanced facial, threading, de-tan, waxing, hair spa, spa manicure and pedicure'],
['The Majestic', 'from ₹45,000', 'Bridal make-up, body massage with scrub, Pearl Platinum facial, full body waxing, crystal spa manicure and pedicure']],
m: [['Groom Classic', '₹12,000', 'Party make-up and hair setting, cut, hair spa, shave, facial, aroma manicure and pedicure'],
['Groom Premium', '₹15,000', 'Party make-up and hair setting, cut, hair spa, shave, Oxygen facial, spa manicure and pedicure'],
['Groom Majestic', '₹18,000', 'Party make-up and hair setting, cut, hair spa, shave, Signature facial, signature spa manicure and pedicure']]};
const FEATURES = [
['base', 'Online booking', 'Service, stylist and time, with automatic assignment'],
['base', 'Front desk', 'Day calendar, walk-ins, check-in and services added mid-visit'],
['base', 'Waiting and turnaround', 'Every step is timed, from the car key to the car back at the door'],
['base', 'Billing and payments', 'Pay online or at the desk, with a GST invoice'],
['base', 'Customer profiles', 'Past visits, concerns and what to recommend'],
['base', 'GST and accounts', 'Daily closing, sales register and tax split'],
['base', 'WhatsApp and email', 'Confirmations, reminders and invoices'],
['base', 'Roles and privacy', 'Each person sees only what their work needs'],
['perf', 'Staff performance', 'Monthly goals, clients, revenue, incentive and a leaderboard'],
['wallet', 'Prepaid wallet', 'Pay ₹10,000, get ₹15,000, and share it with family'],
['offers', 'Offers and rewards', 'Campaigns, deposits and a free service for regulars'],
['feedback', 'Customer feedback', 'Stylist, service, café and valet, asked after each visit'],
['bridal', 'Bridal call-back', 'Customers ask for a consultation call'],
['valet', 'Valet', 'Requested online, and the car comes back when the bill closes'],
['cafe', 'Café orders', 'Ordered from the chair, to eat here or to go, and added to the bill'],
['stock', 'Vendors and stock', 'Low-stock alerts and purchase orders'],
['shop', 'Online store', 'Customers buy, stylists recommend, stock updates'],
['chat', 'Chat assistant', 'Answers common questions and hands over to a person']];
const ADDONS = FEATURES.filter(f => f[0] !== 'base').map(f => f[0]);

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const rs = n => '₹' + Math.round(n).toLocaleString('en-IN');
const rs2 = n => '₹' + n.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const sum = (a, f) => a.reduce((t, x) => t + f(x), 0);
const tm = m => `${(Math.floor(m / 60) + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')} ${m >= 720 ? 'PM' : 'AM'}`;
const BASE = new Date(); BASE.setHours(12, 0, 0, 0);
const dt = d => { const x = new Date(BASE); x.setDate(x.getDate() + d); return x; };
const dl = (d, o = {weekday: 'short', day: 'numeric', month: 'short'}) => dt(d).toLocaleDateString('en-GB', o);
const dn = d => d === S.day ? 'Today' : d === S.day + 1 ? 'Tomorrow' : dl(d);
const act = (...a) => `data-a="${esc(a.join('|'))}"`;
const P = {
  home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', cut: '<circle cx="6" cy="6" r="2.6"/><circle cx="6" cy="18" r="2.6"/><path d="M8.2 7.6L20 17M8.2 16.4L20 7"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="1"/><path d="M4 10h16M8 3v4M16 3v4"/>', bag: '<path d="M5 8h14l-1 12H6zM9 8a3 3 0 016 0"/>',
  wal: '<path d="M4 7h14v12H4zM4 7l10-3v3M14 12h6v3h-6z"/>', cup: '<path d="M5 9h11v5a5 5 0 01-5 5h-1a5 5 0 01-5-5zM16 10h2a2 2 0 010 5h-2M8 3v3M12 3v3"/>',
  car: '<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16M6 16v2M18 16v2"/>', chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>', tel: '<path d="M6 4h3l2 5-2 1a10 10 0 005 5l1-2 5 2v3a2 2 0 01-2 2A15 15 0 014 6a2 2 0 012-2z"/>',
  star: '<path d="M12 3l2.7 5.8 6.3.7-4.700 4.300 1.300 6.200L12 16.900 6.400 20l1.300-6.200L3 9.500l6.300-.7z"/>', ok: '<path d="M5 12.500l4.500 4.500L19 7"/>', back: '<path d="M15 5l-7 7 7 7"/>',
  bell: '<path d="M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4"/>', ppl: '<circle cx="9" cy="8" r="3.500"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 5a3.500 3.500 0 010 6.500M17 14.500c2.500.6 4 2.500 4 5.500"/>'};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const av = (k, c = '') => `<img class="av ${c}" src="${IMG[k]}" alt="${STAFF[k].n}">`;
const first = n => String(n).split(' ')[0];

/* ---------- state ---------- */
const fresh = feat => ({role: 'customer', c: 'welcome', signed: false, name: 'Arjun Nair', phone: '+91 55501 20417', g: 'm', cat: 'hair', draft: newDraft(), day: 0, t: 930,
  visit: null, old: [], walk: [], ov: {}, msgs: [], ban: null, toast: null, orders: [], cart: {}, cafe: {}, wallet: 0, tops: [], fam: 0, reward: null, offer: null, calls: [], fb: [], stars: {s: 5, v: 5, c: 5, p: 5}, note: '',
  stock: Object.fromEntries(PRODUCTS.map(p => [p.id, p.stock])), pos: [], rule: 'quiet', priv: {phone: false, spend: false}, dep: true, feat: feat || Object.fromEntries(ADDONS.map(f => [f, true])),
  dt: 'day', dd: 0, sel: null, ot: 'today', stop: null, hr: null, svall: false, st: 'today', lb: 'rev', sty: 'zubair', cl: 'me', sheet: null, ss: null, pm: 'UPI', chat: [], move: false, closedDay: false, camp: {t: 'New Year glow', d: 300}, wf: {n: '', p: '', g: 'm', s: 'm:hair-cut', y: 'any'}, inv: null, addq: '', car: 'KL 01 AB 4521', bf: {o: 'Wedding', d: '', w: 'Evening'}});
const newDraft = () => ({items: {}, len: {}, H: 'any', S: 'any', day: null, start: null, reward: false});
let S = fresh();
const on = f => !!S.feat[f];

/* ---------- pricing, time and assignment ---------- */
const grp = id => HAIR.includes(SVC[id].cat) ? 'H' : 'S';
const priceOf = (id, len = 0, sty) => { const v = SVC[id]; return (FOUNDER[id] || {})[sty] || v.ps[len] || v.ps[0]; };
const lab = (id, len) => { const v = SVC[id]; return v.n + (v.lens ? ', ' + v.lens[len].toLowerCase() : ''); };
const prange = v => (v.from ? 'from ' : '') + (v.lens ? v.ps.filter(Boolean).map(rs).filter((x, i, a) => !i || i === a.length - 1).join(' to ') : rs(v.ps[0]));
const okItems = v => v.items.filter(i => i.st === 'ok');
const total = v => Math.max(0, sum(okItems(v), i => i.p) - (v.disc || 0));
const paid = v => sum(v.paid, p => p.amt);
const due = v => total(v) - paid(v);
function segs(v) {
  const out = []; let t = v.start;
  for (const i of okItems(v)) if (i.dur) { let s = out.find(x => x.sty === i.sty); if (!s) out.push(s = {sty: i.sty, dur: 0, names: []}); s.dur += i.dur; s.names.push(i.name); }
  for (const s of out) { s.start = t; t += s.dur; s.end = t; }
  return out;
}
const endOf = v => { const g = segs(v); return g.length ? g[g.length - 1].end : v.start; };
/* Sample visits that start late or run over, in minutes, so the late list has something to show */
const LATE = {'rifakat-2': 24, 'javed-2': 9}, OVER = {'sonia-3': 25};
const SOLD = {'rizwan-0': 'genesis', 'zubair-2': 'beardoil', 'sonali-2': 'cfirma'}, ATE = ['filter', 'croissant', 'mint', 'capp', 'grilled'];
/* Sample key customers, and why they matter */
const KEY = {'rizwan-0': 'Highest spender this year', 'rifakat-0': 'Comes every month', 'sonali-2': 'Bride, wedding on 14 February', 'zubair-4': 'Has sent us five friends'};
function samples(day) {
  const out = [];
  SK.forEach((k, si) => DAYBOOK[k].forEach(([start, id, len, name], i) => {
    if (day && (i + si + day) % 3 === 0) return;
    const key = `s${day}-${k}-${i}`, p = priceOf(id, len, k), dur = SVC[id].m, o = S.ov[key] || {}, n = si + i, past = day < S.day, now = day === S.day;
    const arr = start - [6, 3, 8, 4][n % 4], started = start + (LATE[`${k}-${i}`] ?? [0, 2, 4, 1, 3][(si * 2 + i) % 5]), fin = started + dur + (OVER[`${k}-${i}`] ?? [-2, 3, 0, 4, -4][n % 5]), billed = fin + [3, 4, 6, 2][n % 4];
    const L = {arr, started, fin, billed, ...(n % 3 === 0 ? {key: arr - 9, parked: arr - 9 + [5, 7, 4, 6][n % 4], called: billed, door: billed + [4, 6, 8, 5][n % 4]} : {}), ...(n % 3 === 1 ? {order: started + 6, served: started + 6 + [6, 9, 12, 7][n % 4]} : {})};
    const log = {...Object.fromEntries(Object.entries(L).filter(([, t]) => past || (now && t <= S.t))), ...o.log};
    const status = o.status || (past || (now && S.t >= fin) ? 'closed' : now && S.t >= started ? 'inservice' : now && S.t >= arr ? 'arrived' : 'booked');
    const its = [{k: 'svc', id, name: lab(id, len), p, dur, sty: k, st: 'ok'}], ate = CAFE.find(c => c.id === ATE[n % 5]), got = PRODUCTS.find(x => x.id === SOLD[`${k}-${i}`]);
    if (on('cafe') && log.order != null) its.push({k: 'cafe', name: ate.n, p: ate.p, dur: 0, st: 'ok'});
    if (on('shop') && got && status === 'closed') its.push({k: 'product', id: got.id, name: got.n, p: got.p, dur: 0, st: 'ok'});
    out.push({id: key, why: KEY[`${k}-${i}`], name, phone: `+91 5550${si} 1${i}0${40 + si * 7 + i}`, g: id[0], day, start, status, log, sample: true, disc: 0, paid: status === 'closed' ? [{m: o.m || ['UPI', 'Card', 'UPI', 'Cash'][(i + si) % 4], amt: sum(its, x => x.p)}] : [],
      items: its});
  }));
  return out;
}
const live = () => [...S.old, ...(S.visit ? [S.visit] : []), ...S.walk];
const all = day => [...samples(day), ...live().filter(v => v.day === day)];
const find = id => live().find(v => v.id === id) || samples(S.dd).find(v => v.id === id) || samples(S.day).find(v => v.id === id);
const busy = (sty, day, skip) => all(day).filter(v => v.id !== skip && v.status !== 'cancelled').flatMap(segs).filter(s => s.sty === sty);
const free = (sty, day, a, d, skip) => a >= 600 && a + d <= 1200 && !busy(sty, day, skip).some(s => a < s.end && a + d > s.start);
const able = (g, cats) => SK.filter(k => STAFF[k].grp === g && cats.every(c => STAFF[k].cats.includes(c)));
const RULES = {quiet: ['Quietest first', 'Fewest booked minutes that day'], turn: ['Take turns', 'Fewest clients that day'], senior: ['Senior first', 'In the order of the team list']};
function pick(g, cats, day, a, d, want, skip) {
  if (want !== 'any') return free(want, day, a, d, skip) ? want : null;
  const c = able(g, cats).filter(k => !STAFF[k].founder && free(k, day, a, d, skip));
  const mins = k => sum(busy(k, day, skip), s => s.dur), cnt = k => busy(k, day, skip).length;
  if (S.rule === 'quiet') c.sort((x, y) => mins(x) - mins(y)); if (S.rule === 'turn') c.sort((x, y) => cnt(x) - cnt(y));
  return c[0] || null;
}
const dIds = (d = S.draft) => Object.keys(d.items).sort((a, b) => grp(a) < grp(b) ? -1 : 1);
const RW = 'm:coco-nourisher-head-massage';
const dAll = (d = S.draft) => { const a = dIds(d); return d.reward && !d.items[RW] ? [RW, ...a].sort((x, y) => grp(x) < grp(y) ? -1 : 1) : a; };
function plan(d, a, day = d.day, skip) {
  const res = {}; let t = a;
  for (const g of ['H', 'S']) {
    const ids = dAll(d).filter(i => grp(i) === g); if (!ids.length) continue;
    const dur = sum(ids, i => SVC[i].m), k = pick(g, [...new Set(ids.map(i => SVC[i].cat))], day, t, dur, d[g], skip);
    if (!k) return null; res[g] = k; t += dur;
  }
  return res;
}
const keepWho = d => { d.start = null; for (const g of ['H', 'S']) { const c = dAll(d).filter(i => grp(i) === g).map(i => SVC[i].cat); if (d[g] !== 'any' && !able(g, c).includes(d[g])) d[g] = 'any'; } };
const mkItem = (id, len, sty, x = {}) => ({k: 'svc', id, name: lab(id, len), p: priceOf(id, len, sty), dur: SVC[id].m, sty, st: 'ok', from: SVC[id].from, ...x});
const dItems = (d, pl) => dAll(d).map(id => { const sty = pl ? pl[grp(id)] : d[grp(id)]; return mkItem(id, d.len[id] || 0, sty, d.reward && id === RW ? {p: 0, name: lab(id, 0) + ' (free, reward)'} : {}); });
const dTotal = d => sum(dItems(d, d.start != null ? plan(d, d.start) : null), i => i.p);
const dDisc = d => S.offer && !S.offer.used ? Math.min(S.offer.d, dTotal(d)) : 0;

/* ---------- messages between roles ---------- */
const msg = (t, ban = true) => { S.msgs.push({t, at: tm(S.t), d: S.day}); if (ban) { S.ban = t; toast(`WhatsApp sent to ${first(S.name)}`, 'customer'); } };
const toast = (t, role) => { S.toast = {t, role}; };
const pay = (v, m, amt) => { if (m === 'Wallet') S.wallet -= amt; v.paid.push({m, amt}); };

/* ---------- step times: every action stamps the clock ---------- */
const stamp = (v, k) => { if (v.sample) S.ov[v.id] = {...S.ov[v.id], log: {...S.ov[v.id]?.log, [k]: S.t}}; else (v.log ||= {})[k] = S.t; };
const ovSet = (id, x) => { S.ov[id] = {...S.ov[id], ...x}; };
const skipTo = v => { if (v.day > S.day) { S.day = v.day; S.t = 0; if (v.me) msg(`Reminder: ${v.items[0].name} at ${tm(v.start)}. Reply here to change it.`, false); } };

/* ---------- actions ---------- */
function commit(m, amt) {
  if (S.visit && S.visit.status === 'closed') { S.old.push(S.visit); S.visit = null; }
  const d = S.draft, pl = plan(d, d.start);
  const v = {id: 'me' + (S.old.length || ''), me: true, name: S.name, phone: S.phone, g: S.g, day: d.day, start: d.start, status: 'booked', disc: dDisc(d), paid: [], items: dItems(d, pl), auto: ['H', 'S'].filter(g => pl[g] && d[g] === 'any').map(g => pl[g])};
  S.visit = v; if (amt) pay(v, m, amt);
  if (v.disc) S.offer.used = true; if (d.reward) S.reward.used = true;
  S.draft = newDraft(); S.dd = v.day; S.sel = v.id; S.sty = segs(v)[0].sty; S.sheet = null; S.c = 'done'; S.stars = {s: 5, v: 5, c: 5, p: 5}; S.note = '';
  msg(`Your booking is confirmed.\n${v.items.map(i => i.name).join(', ')} with ${segs(v).map(s => STAFF[s.sty].n).join(' and ')}\n${dl(v.day)}, ${tm(v.start)}\nThejas Golf Links Road, Kowdiar`);
}
const A = {
  role(r) { S.role = r; S.ss = null; S.toast = null; if (r === 'desk') S.dd = S.visit && S.visit.status === 'booked' ? S.visit.day : S.day; },
  to(c) { S.c = c; S.ban = null; S.sheet = null; if (c === 'services' && S.move) S.move = false; },
  signin() { S.signed = true; S.c = 'home'; },
  g(g) { S.g = g; S.cat = 'hair'; S.draft = newDraft(); },
  cat(c) { S.cat = c; },
  svc(id) { const d = S.draft; if (d.items[id]) delete d.items[id]; else d.items[id] = 1; keepWho(d); },
  with(k) { const d = S.draft = newDraft(); d[STAFF[k].grp] = k; S.cat = STAFF[k].grp === 'S' ? 'face' : 'hair'; S.move = false; S.c = 'services'; },
  len(id, n) { S.draft.items[id] = 1; S.draft.len[id] = +n; },
  who(g, k) { S.draft[g] = k; S.draft.start = null; },
  day(d) { S.draft.day = +d; S.draft.start = null; },
  slot(t) { S.draft.start = +t; },
  book(m) { const t = dTotal(S.draft) - dDisc(S.draft); if (m === 'later') commit(); else S.sheet = {t: 'pay', why: 'book', amt: m === 'dep' ? Math.round(t * .2) : t}; },
  moveit() { S.move = true; const v = S.visit, d = S.draft = newDraft(); v.items.filter(i => i.k === 'svc' && i.id).forEach(i => { d.items[i.id] = 1; d[grp(i.id)] = i.sty; }); d.day = v.day; S.c = 'time'; },
  domove() { const v = S.visit; v.day = S.draft.day; v.start = S.draft.start; S.dd = v.day; S.move = false; S.draft = newDraft(); S.c = 'visit'; msg(`Your visit has moved to ${dl(v.day)}, ${tm(v.start)}.`); },
  cancel(id) { const v = find(id), me = v.me; if (me) { if (paid(v)) { S.wallet += on('wallet') ? paid(v) : 0; } S.visit = null; S.c = 'home'; msg('Your booking is cancelled.' + (paid(v) ? on('wallet') ? ` ${rs(paid(v))} is back in your wallet.` : ` ${rs(paid(v))} will be refunded.` : '')); } else if (v.sample) ovSet(id, {status: 'cancelled'}); else S.walk = S.walk.filter(x => x !== v); S.sel = null; },
  sheet(t) { S.sheet = {t}; }, noSheet() { S.sheet = null; S.ss = null; },
  paydue() { S.sheet = {t: 'pay', why: 'due', amt: due(S.visit)}; },
  pay(m) {
    const {why, amt} = S.sheet; S.sheet = null;
    if (why === 'book') return commit(m, amt);
    if (why === 'due') { pay(S.visit, m, amt); toast(`${first(S.name)} paid ${rs(amt)} by ${m}`, 'desk'); }
    if (why === 'top') { S.wallet += amt * (amt === 10000 ? 1.5 : 1.75); S.tops.push({amt, m}); msg(`${rs(amt)} added. Your wallet balance is ${rs(S.wallet)}.`, false); }
    if (why === 'shop') {
      const its = Object.entries(S.cart).map(([id, q]) => ({...PRODUCTS.find(p => p.id === id), q}));
      its.forEach(i => S.stock[i.id] -= i.q); if (m === 'Wallet') S.wallet -= amt;
      S.orders.push({id: 'o' + S.orders.length, its, amt, m, st: 'new', day: S.day}); S.cart = {}; S.c = 'orders'; msg(`Order received: ${its.map(i => i.n).join(', ')}. We will tell you when it is ready to collect.`, false); toast('New store order', 'desk');
    }
  },
  valet() { S.visit.valet = 'asked'; stamp(S.visit, 'asked'); S.sheet = null; toast('Valet request sent', 'valet'); },
  vpark() { const v = S.visit; skipTo(v); S.t = Math.max(S.t + 1, v.status === 'booked' ? v.start - 14 : 0); stamp(v, 'key'); S.t += 6; stamp(v, 'parked'); v.valet = 'parked'; msg(`Your car ${S.car} is parked in bay 3. We will bring it round when your bill closes.`); },
  vbring() { S.t += 5; stamp(S.visit, 'door'); S.visit.valet = 'ready'; if (S.visit.fb && on('feedback')) S.c = 'thanks'; msg(`Your car ${S.car} is at the door. See you soon.`); },
  vcall() { S.visit.valet = 'called'; stamp(S.visit, 'called'); toast('The valet has been told', 'valet'); },
  checkin(id) { const v = find(id); if (v.sample) { ovSet(id, {status: 'arrived'}); stamp(v, 'arr'); return; } skipTo(v); S.t = Math.max(S.t + 2, v.start - 5); stamp(v, 'arr'); v.status = 'arrived'; S.sty = segs(v)[0].sty; toast(`${STAFF[S.sty].n} knows ${first(v.name)} is here`, 'stylist'); if (v.me) msg(`Welcome, ${first(v.name)}. ${STAFF[S.sty].n} will be with you shortly.`, false); },
  start(id) { const v = find(id); if (v.sample) { ovSet(id, {status: 'inservice'}); stamp(v, 'started'); return; } S.t = Math.max(S.t + 2, v.start); stamp(v, 'started'); v.status = 'inservice'; if (v.me) S.c = 'visit'; },
  adds(id) { S.ss = {t: 'add', v: id, tab: 'sug'}; S.addq = ''; },
  atab(t) { S.ss.tab = t; },
  ask(id, len = 0) { const v = find(S.ss.v), sty = STAFF[S.sty].cats.includes(SVC[id].cat) ? S.sty : able(grp(id), [SVC[id].cat]).find(k => !STAFF[k].founder) || able(grp(id), [SVC[id].cat])[0]; addItem(v, mkItem(id, +len, sty, {by: S.sty, extra: 1})); },
  askp(id) { const p = PRODUCTS.find(x => x.id === id); addItem(find(S.ss.v), {k: 'product', id, name: p.n, p: p.p, dur: 0, sty: S.sty, by: S.sty, extra: 1, st: 'ok'}); },
  adj(id, amt) { addItem(find(id), {k: 'adj', name: 'Length and condition', p: +amt, dur: 0, sty: S.sty, by: S.sty, st: 'ok'}); },
  approve(n) { const v = S.visit; S.t += 1; v.items.filter(i => i.st === 'ask').forEach(i => { i.st = 'ok'; if (i.k === 'product') S.stock[i.id]--; }); toast(`${first(S.name)} said yes`, 'stylist'); if (n === 'pay' && due(v) > 0) S.sheet = {t: 'pay', why: 'due', amt: due(v)}; },
  nope(i) { S.visit.items[i].st = 'no'; toast(`${first(S.name)} said no thanks`, 'stylist'); },
  finish(id) { const v = find(id); if (v.sample) { ovSet(id, {status: 'done'}); stamp(v, 'fin'); return; } v.items.forEach(i => { if (i.st === 'ask') i.st = 'no'; }); S.t = Math.max(S.t + 1, (v.log?.started ?? v.start) + booked(v)); stamp(v, 'fin'); v.status = 'done'; S.sel = v.id; toast(`${first(v.name)} is ready to bill`, 'desk'); },
  sel(id) { S.sel = S.sel === id ? null : id; }, unsel() { S.sel = null; },
  dday(n) { S.dd = Math.max(S.day, S.dd + +n); S.sel = null; },
  dt(t) { S.dt = t; }, ot(t) { S.ot = t; }, st(t) { S.st = t; }, lb(k) { S.lb = k; }, pm(m) { S.pm = m; }, cl(c) { S.cl = c; },
  bill(id) {
    const v = find(id); if (v.sample) { ovSet(id, {status: 'closed', m: S.pm}); stamp(v, 'billed'); return; }
    if (due(v) > 0) pay(v, S.pm, due(v)); v.status = 'closed'; S.t += 4; v.at = S.t; stamp(v, 'billed');
    if (v.me) {
      msg(`Thank you, ${first(v.name)}. Your invoice for ${rs(total(v))} is here, with a copy on email.`);
      if (v.valet === 'parked') { v.valet = 'called'; stamp(v, 'called'); } else if (v.valet === 'asked') v.valet = null;
      if (on('offers') && (3 + S.old.length + 1) % 4 === 0) { S.reward = {till: dl(S.day + 30, {day: 'numeric', month: 'long'})}; msg(`This was your 4th visit. A free Coco Nourisher head massage is yours until ${S.reward.till}.`, false); }
      S.c = on('feedback') ? 'feedback' : 'receipt'; S.inv = v.id;
    }
  },
  inv(id) { S.inv = id; S.c = 'receipt'; }, deskinv(id) { S.ss = {t: 'inv', v: id}; },
  walkin() { S.ss = {t: 'walk'}; }, wg(g) { S.wf.g = g; S.wf.s = g + (g === 'm' ? ':hair-cut' : ':regular-cut'); S.wf.y = 'any'; },
  savewalk() { const f = S.wf, w = walkSlot(); if (!f.n.trim() || !w) return; const v = {id: 'w' + S.walk.length, name: f.n.trim(), phone: f.p.trim() || 'Not given', g: f.g, day: w.day, start: w.a, status: 'booked', disc: 0, paid: [], items: [mkItem(f.s, 0, w.k)]}; S.walk.push(v); S.sel = v.id; S.dd = v.day; S.ss = null; S.wf = {n: '', p: '', g: 'm', s: 'm:hair-cut', y: 'any'}; S.dt = 'day'; },
  cadd(id, n = 1) { S.cafe[id] = Math.max(0, (S.cafe[id] || 0) + +n); if (!S.cafe[id]) delete S.cafe[id]; },
  cafeorder(how) { if (!how) { S.sheet = {t: 'cafe'}; return; } S.sheet = null; const v = S.visit, its = Object.entries(S.cafe).map(([id, q]) => ({...CAFE.find(c => c.id === id), q})); its.forEach(i => v.items.push({k: 'cafe', name: i.n + (i.q > 1 ? ' × ' + i.q : ''), p: i.p * i.q, dur: 0, st: 'ok'})); S.t += 2; (v.cafe ||= []).push({its, how, st: 'new', at: S.t}); S.cafe = {}; S.c = 'visit'; toast(how === 'togo' ? 'New café order, to go' : 'New café order', 'cafe'); },
  cafenext(i) { const o = S.visit.cafe[i]; o.st = o.st === 'new' ? 'making' : 'served'; S.t += o.st === 'making' ? 2 : 5; if (o.st === 'served') o.done = S.t; if (o.st === 'served') { const w = o.its.map(x => x.n.toLowerCase()).join(' and '); if (o.how === 'togo') { msg(`Packed to go: ${w}. Collect it at the front desk.`, false); toast('To-go order at the front desk', 'desk'); } else msg(`Enjoy your ${w}.`, false); } },
  cafegive(i) { const o = S.visit.cafe[i]; o.gave = S.t; toast('To-go order handed over', 'cafe'); },
  cart(id, n = 1) { S.cart[id] = Math.min(S.stock[id], Math.max(0, (S.cart[id] || 0) + +n)); if (!S.cart[id]) delete S.cart[id]; },
  checkout() { S.sheet = {t: 'pay', why: 'shop', amt: cartTotal()}; },
  ostep(id) { const o = S.orders.find(x => x.id === id); o.st = o.st === 'new' ? 'ready' : 'collected'; if (o.st === 'ready') msg('Your order is packed and waiting at the front desk.'); },
  top(a) { S.sheet = {t: 'pay', why: 'top', amt: +a}; },
  gift() { S.wallet -= 500; S.fam += 500; msg(`₹500 of wallet credit sent to Nikhil Nair.`, false); },
  usereward() { S.draft.reward = true; keepWho(S.draft); S.g = 'm'; S.c = 'services'; }, dropreward() { S.draft.reward = false; S.draft.start = null; },
  callme(pk) { S.calls.push({n: S.name, ph: S.phone, pk: pk || '', ...S.bf, st: 'new'}); S.c = 'called'; toast('New call-back request', 'desk'); },
  callok(i) { S.calls[i].st = 'done'; msg(S.calls[i].chat ? 'Thanks for talking to us. Anything else, just ask here.' : 'It was lovely talking to you. Your bridal consultation notes are saved to your profile.', false); },
  star(k, n) { S.stars[k] = +n; },
  sendfb() { S.fb.push({n: S.name, sty: segs(S.visit)[0].sty, ...S.stars, cafe: !!S.visit.cafe, valet: !!S.visit.valet, p: S.visit.valet === 'ready' ? S.stars.p : null, note: S.note, day: S.day}); S.visit.fb = true; S.c = 'thanks'; toast('Feedback received', 'owner'); },
  valfb() { S.fb[S.fb.length - 1].p = S.stars.p; S.c = 'thanks'; toast('Valet rating received', 'owner'); },
  stop(k) { S.stop = S.stop === k ? null : k; }, hr(h) { S.hr = S.hr === +h ? null : +h; }, svall() { S.svall = !S.svall; },
  po(id) { const p = PRODUCTS.find(x => x.id === id); S.pos.push({id, n: p.n, q: 12, cost: Math.round(p.p * .6) * 12, v: p.v, st: 'sent', no: 'PO-' + (208 + S.pos.length)}); },
  recv(i) { const o = S.pos[i]; o.st = 'received'; S.stock[o.id] += o.q; },
  rule(r) { S.rule = r; }, priv(k) { S.priv[k] = !S.priv[k]; }, deps() { S.dep = !S.dep; },
  campaign() { S.offer = {...S.camp, d: Math.max(0, Math.min(2000, +S.camp.d || 0))}; msg(`${S.offer.t}: ${rs(S.offer.d)} off your next visit. Book from the app and it comes off the bill.`); },
  closeday() { S.closedDay = true; },
  copycsv() { const r = ['Invoice,Customer,Taxable,CGST,SGST,Total,Paid by', ...invoices().map(i => [i.no, i.name, (i.tot / 1.05).toFixed(2), (i.tot / 1.05 * .025).toFixed(2), (i.tot / 1.05 * .025).toFixed(2), i.tot, i.mode].join(','))].join('\n'); navigator.clipboard?.writeText(r).then(() => { S.copied = true; render(); }, () => {}); },
  feat(f) { S.feat[f] = !S.feat[f]; fixScreens(); }, preset(p) { ADDONS.forEach(f => S.feat[f] = p === 'all'); fixScreens(); },
  say(k) { reply(k); },
  restart() { S = fresh(S.feat); }, jump(n) { jump(+n); }, goHint() { const h = hint(); if (h) show(h); }, doHint() { const h = hint(); show(h); if (h.do) h.do(); },
  toastgo() { A.role(S.toast.role); }, ban() { S.ban = null; S.c = 'messages'; }
};
function fixScreens() { const m = {shop: 'shop', cart: 'shop', orders: 'shop', wallet: 'wallet', cafe: 'cafe', bridal: 'bridal', called: 'bridal', chat: 'chat', feedback: 'feedback'}; if (m[S.c] && !on(m[S.c])) S.c = 'home'; const o = {stock: 'stock', people: 'perf', offers: 'offers', voice: 'feedback'}; if (o[S.ot] && !on(o[S.ot])) S.ot = 'today'; if ((S.st === 'num' && !on('perf')) || (S.st === 'qual' && !on('feedback'))) S.st = 'today'; }
function addItem(v, it) { if (v.me && it.k !== 'cafe') { it.st = 'ask'; S.c = 'visit'; S.sheet = null; } else if (it.k === 'product') S.stock[it.id]--; v.items.push(it); S.ss = null; if (v.status === 'inservice') S.t += 4; if (v.me) msg(`${STAFF[S.sty].n} suggests: ${it.name}, ${it.p ? rs(it.p) : 'free'}. Tap to say yes or no.`); }
const cartTotal = () => sum(Object.entries(S.cart), ([id, q]) => PRODUCTS.find(p => p.id === id).p * q);
function walkSlot() { const f = S.wf, d = SVC[f.s].m; for (let day = S.dd; day < S.dd + 8; day++) { if (day !== S.day && dt(day).getDay() === 1) continue; for (let a = day === S.day ? Math.max(600, Math.ceil(S.t / 15) * 15) : 600; a + d <= 1200; a += 15) { const k = pick(grp(f.s), [SVC[f.s].cat], day, a, d, f.y); if (k) return {a, k, day}; } } return null; }
function invoices() {
  const a = all(S.day).filter(v => v.status === 'closed').map(v => ({v, id: v.id, at: v.at || endOf(v), name: v.name, tot: total(v), pays: v.paid, mode: [...new Set(v.paid.map(p => p.m))].join(' + ') || 'Free'}));
  S.orders.filter(o => o.day === S.day).forEach(o => a.push({id: o.id, at: S.t, name: S.name + ' (store)', tot: o.amt, pays: [{m: o.m, amt: o.amt}], mode: o.m, order: 1}));
  return a.sort((x, y) => x.at - y.at).map((x, i) => ({...x, no: 'JR-' + (4120 + i)}));
}
function perStaff(k) {
  const it = all(S.day).filter(v => v.status === 'closed').flatMap(okItems).filter(i => i.sty === k || i.by === k), mine = it.filter(i => i.sty === k), ex = it.filter(i => (i.extra || i.k === 'product') && (i.by || i.sty) === k);
  return {rev: sum(mine, i => i.p), ex: sum(ex, i => i.p), inc: sum(mine.filter(i => !i.extra && i.k !== 'product'), i => i.p) * .05 + sum(ex, i => i.p) * .1, n: all(S.day).filter(v => v.status === 'closed' && segs(v).some(s => s.sty === k)).length};
}
/* ---------- goals, quality, turnaround (sample figures plus today's) ---------- */
const GOAL = {javed: 250000, rizwan: 300000, zubair: 150000, rifakat: 200000, sonali: 240000, sonia: 120000};
const TREND = {javed: [4.7, 4.8, 4.8, 4.9, 4.8], rizwan: [4.6, 4.7, 4.7, 4.8, 4.8], zubair: [4.4, 4.5, 4.5, 4.6, 4.6], rifakat: [4.6, 4.5, 4.6, 4.5, 4.6], sonali: [4.6, 4.6, 4.7, 4.8, 4.8], sonia: [4.4, 4.5, 4.6, 4.6, 4.7]};
const ONTIME = {javed: 163, rizwan: 129, zubair: 197, rifakat: 121, sonali: 128, sonia: 112};
const BACK = {javed: 71, rizwan: 66, zubair: 68, rifakat: 57, sonali: 73, sonia: 61};
const SAID = {javed: [[5, 'Exactly the cut I asked for.', 3], [5, 'Worth the wait.', 6]], rizwan: [[5, 'The colour looks natural.', 2], [4, 'Lovely result, took a little long.', 5]], zubair: [[5, 'Quick, neat and friendly.', 2], [4, 'Good cut. Started a few minutes late.', 4]], rifakat: [[5, 'My hair feels so soft.', 3], [4, 'Nice finish.', 7]], sonali: [[5, 'My skin has never felt better.', 1], [5, 'Very gentle.', 4]], sonia: [[5, 'So relaxing.', 2], [4, 'Good pedicure.', 6]]};
const CARE = {p: [4.6, 112], c: [4.5, 96]};
const care = q => { const f = S.fb.filter(x => x[q] && (q === 'p' ? x.valet : x.cafe)), [a, n] = CARE[q]; return [((a * n + sum(f, x => x[q])) / (n + f.length)).toFixed(2), n + f.length]; };
const crew = () => { const n = sum(SK, ratings); return [(sum(SK, k => rating(k) * ratings(k)) / n).toFixed(2), n]; };
const mon = (o = 0, l = 'long') => { const x = dt(S.day); x.setDate(1); x.setMonth(x.getMonth() + o); return x.toLocaleDateString('en-GB', {month: l}); };
const booked = v => sum(okItems(v), i => i.dur);
const mins = n => `${Math.round(n)} min`;
const LEEWAY = 5;
const onTime = k => { const d = all(S.day).filter(v => v.status === 'closed' && v.log?.started && segs(v)[0]?.sty === k); return Math.round((ONTIME[k] + d.filter(v => v.log.started - v.start <= LEEWAY).length) / (CLIENTS[k] + d.length) * 100); };
/* The visit as stops: key, name, what is timed, from, to, aim in minutes, needs feature. The chair is timed against the booked length. */
const STOPS = [['park', 'Arrive', 'Key to parked', 'key', 'parked', 8, 'valet'], ['wait', 'Check in', 'Arrival to chair', 'arr', 'started', 10], ['chair', 'Chair', 'Start to finish', 'started', 'fin', 0], ['cafe', 'Café', 'Order to served', 'order', 'served', 10, 'cafe'], ['bill', 'Bill', 'Finish to paid', 'fin', 'billed', 3], ['car', 'Leave', 'Call to car at door', 'called', 'door', 7, 'valet']];
const avg = a => sum(a, x => x) / a.length;
const flag = (c, t) => `<span class="tag flag ${c}">${t}</span>`;
function stopData(x) {
  const [k, , , a, b] = x, pts = all(S.day).filter(v => v.status !== 'cancelled').flatMap(v => k === 'cafe' && v.cafe ? v.cafe.filter(o => o.done).map(o => ({n: v.name, t: o.at, m: o.done - o.at})) : v.log?.[a] != null && v.log[b] != null ? [{n: v.name, t: v.log[a], m: v.log[b] - v.log[a], bk: booked(v)}] : []).sort((p, q) => p.t - q.t);
  if (!pts.length) return null;
  const m = Math.round(avg(pts.map(p => p.m))), ch = k === 'chair', aim = ch ? Math.round(avg(pts.map(p => p.bk))) : x[5], over = m - aim, ok = over <= (ch ? LEEWAY : 0);
  return {k, name: x[1], what: x[2], pts, m, aim, ch, c: ok ? 'good' : m > aim * 1.5 ? 'bad' : 'late', say: ok ? 'On target' : `${over} min over`};
}
const dial = d => `<svg class="dial ${d.c}" viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(135 50 50)"><circle class="tr" cx="50" cy="50" r="41" pathLength="100" stroke-dasharray="75 100"/><circle class="vl" cx="50" cy="50" r="41" pathLength="100" stroke-dasharray="${Math.min(75, d.m / d.aim * 50).toFixed(1)} 100"/><path class="am" d="M84 50H99" transform="rotate(180 50 50)"/></g><text class="dv" x="50" y="55">${d.m}</text><text x="50" y="72">min</text></svg>`;
function dayPlot(d) {
  const nar = innerWidth < 701, W = nar ? 330 : 1100, H = 190, y0 = 156, val = p => d.ch ? p.m - p.bk : p.m, aim = d.ch ? LEEWAY : d.aim, lo = Math.min(0, ...d.pts.map(val)), hi = Math.max(aim * 1.4, ...d.pts.map(val)), x = t => 34 + (Math.min(1200, Math.max(585, t)) - 585) / 615 * (W - 52), y = m => y0 - (m - lo) / (hi - lo) * (y0 - 24);
  const f = m => d.ch ? m > 0 ? `${m} min over` : m < 0 ? `${-m} min under` : 'exactly as booked' : `${m} min`, hrs = [600, 720, 840, 960, 1080, 1200];
  const worst = d.pts.reduce((a, b) => val(b) > val(a) ? b : a), n = d.pts.filter(p => val(p) > aim).length;
  return `<div class="card sdet"><div class="sb"><h3>${d.name} through the day</h3><small>${d.ch ? 'Minutes over or under the booked time' : d.what}</small></div><svg class="plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="${d.pts.map(p => `${tm(p.t)} ${f(val(p))}`).join(', ')}">${lo < 0 ? `<path class="ax" d="M30 ${y(0)}H${W - 10}"/><text x="24" y="${y(0) + 4}" class="e">0</text>` : ''}<path class="ax" d="M30 ${y0 + 8}H${W - 10}"/><path class="aimln" d="M30 ${y(aim)}H${W - 10}"/><text x="24" y="${y(aim) + 4}" class="e">${aim}</text>${hrs.map(h => `<text x="${x(h)}" y="${H - 6}">${tm(h).replace(':00', '')}</text>`).join('')}${d.pts.map(p => `<g><title>${esc(p.n)}, ${tm(p.t)}: ${f(val(p))}</title><circle class="hit" cx="${x(p.t)}" cy="${y(val(p))}" r="14"/><circle class="${val(p) <= aim ? 'good' : val(p) > aim * 1.5 ? 'bad' : 'late'}" cx="${x(p.t)}" cy="${y(val(p))}" r="6"/></g>`).join('')}</svg>
  <p class="s">${d.ch ? `The dashed line is ${LEEWAY} minutes over the booked time.` : `The dashed line is the aim, ${mins(aim)}.`} ${n ? `${n} of ${d.pts.length} went past it. Slowest: ${esc(worst.n)}, ${f(val(worst))}, at ${tm(worst.t)}.` : `All ${d.pts.length} were within it.`}</p></div>`;
}
const stopMap = () => { const a = STOPS.filter(x => !x[6] || on(x[6])).map(stopData).filter(Boolean); return a.length ? `<div class="stops" style="--k:${a.length}">${a.map(d => `<button class="stop ${S.stop === d.k ? 'on' : ''}" aria-expanded="${S.stop === d.k}" ${act('stop', d.k)}>${dial(d)}<span><b>${d.name}</b><small>${d.what}</small><small>${d.ch ? `Booked ${mins(d.aim)}` : `Aim ${mins(d.aim)}`}</small>${flag(d.c, d.say)}</span></button>${S.stop === d.k ? dayPlot(d) : ''}`).join('')}</div>` : '<p>No times yet today.</p>'; };
function floor() {
  const a = all(S.day).filter(v => segs(v).length), who = v => segs(v)[0].sty, w = a.filter(v => v.status === 'arrived').map(v => ({v, k: who(v), m: S.t - (v.log?.arr ?? S.t)})).sort((x, y) => y.m - x.m), late = [];
  a.forEach(v => { const k = who(v), n = S.t - v.start, o = S.t - (v.log?.started ?? S.t) - booked(v); if (v.status === 'arrived' && n > LEEWAY) late.push({v, k, m: n, t: `${STAFF[k].n} is behind. Booked for ${tm(v.start)}`}); if (v.status === 'booked' && n > LEEWAY) late.push({v, k, m: n, t: `Not here yet. Booked for ${tm(v.start)}`}); if (v.status === 'inservice' && o > LEEWAY) late.push({v, k, m: o, t: `Still in ${STAFF[k].n}’s chair, past the booked time`, over: 1}); });
  return {w, late: late.sort((x, y) => y.m - x.m)};
}
const floorRow = (x, tag) => `<div class="row"><span class="g1"><b>${esc(x.v.name)}</b><br><small>${x.t || `For ${STAFF[x.k].n} at ${tm(x.v.start)}`}</small></span>${tag}</div>`;
const lateList = f => f.late.length ? f.late.map(x => floorRow(x, flag('bad', `${x.m} min ${x.over ? 'over' : 'late'}`))).join('') : '<p>Everyone is on time.</p>';
const TIMES = [['key', 'Valet took the key'], ['parked', 'Car parked'], ['arr', 'Arrived'], ['started', 'Service started'], ['order', 'Café ordered'], ['served', v => v.cafe?.[0].how === 'togo' ? 'Café order packed' : 'Café served'], ['gave', 'To-go bag handed over'], ['fin', 'Service finished'], ['billed', 'Bill closed'], ['called', 'Car called'], ['door', 'Car at the door']];
const timeline = v => { const l = {...v.log}; if (v.cafe) { l.order = v.cafe[0].at; if (v.cafe[0].done) l.served = v.cafe[0].done; if (v.cafe[0].gave) l.gave = v.cafe[0].gave; } const a = TIMES.filter(([k]) => l[k] != null).sort((x, y) => l[x[0]] - l[y[0]]); return a.length ? `<div><h3>Visit times</h3>${a.map(([k, t]) => `<div class="li"><span>${t.call ? t(v) : t}</span><span class="n">${tm(l[k])}</span></div>`).join('')}</div>` : ''; };
const goalBar = (k, r) => { const p = Math.floor(r / GOAL[k] * 100); return `<div class="meter good" role="img" aria-label="${p}% of the goal"><i style="width:${Math.min(100, p)}%"></i></div>`; };
const score = (l, [a, n]) => `<div class="card"><h3>${l}</h3><b class="sc n">${a}</b><small>of 5, ${n} ratings</small></div>`;
const starRow = (k, l) => `<div class="card"><h3>${l}</h3><div class="row" style="gap:0;margin-top:6px">${[1, 2, 3, 4, 5].map(n => `<button class="star ${S.stars[k] >= n ? 'on' : ''}" aria-label="${n} stars for ${l}" ${act('star', k, n)}>${ic('star')}</button>`).join('')}</div></div>`;
function trend(k) {
  const v = [...TREND[k], +rating(k)], x = i => 24 + i * 54, y = n => 78 - (n - 4) * 60;
  return `<svg class="trend" viewBox="0 0 318 116" role="img" aria-label="Average rating by month: ${v.map((n, i) => `${mon(i - 5)} ${n}`).join(', ')}"><path class="ax" d="M10 78H308"/><path class="ln" d="M${v.map((n, i) => `${x(i)} ${y(n)}`).join('L')}"/>${v.map((n, i) => `<g><title>${mon(i - 5)}: ${n} of 5</title><circle class="hit" cx="${x(i)}" cy="${y(n)}" r="20"/><circle class="pt0" cx="${x(i)}" cy="${y(n)}" r="${i === 5 ? 5.5 : 4}"/>${i % 5 ? '' : `<text class="v" x="${x(i)}" y="${y(n) - 12}">${n}</text>`}<text x="${x(i)}" y="102">${mon(i - 5, 'short')}</text></g>`).join('')}</svg>`;
}
const RATE = {javed: [4.9, 64], rizwan: [4.8, 58], zubair: [4.7, 49], rifakat: [4.6, 45], sonali: [4.8, 52], sonia: [4.7, 38]};
const MONTH = {javed: 214500, rizwan: 268000, zubair: 131200, rifakat: 176400, sonali: 243800, sonia: 98600};
const CLIENTS = {javed: 186, rizwan: 152, zubair: 214, rifakat: 148, sonali: 139, sonia: 121};
const ratings = k => RATE[k][1] + S.fb.filter(x => x.sty === k).length;
const BOARD = {rev: ['Revenue', k => MONTH[k] + perStaff(k).rev], cl: ['Clients', k => CLIENTS[k] + perStaff(k).n], rt: ['Rating', k => +rating(k)]};
const ord = n => n + (['th', 'st', 'nd', 'rd'][n] || 'th');
const board = by => { const f = BOARD[by][1], a = SK.map(k => [k, f(k)]).sort((x, y) => y[1] - x[1]); return a.map(([k, v]) => ({k, v, at: a.findIndex(x => x[1] === v) + 1})); };
const rating = k => { const f = S.fb.filter(x => x.sty === k), [r, n] = RATE[k]; return ((r * n + sum(f, x => x.s)) / (n + f.length)).toFixed(2); };
function reply(q) {
  const say = t => S.chat.push({t}), l = q.toLowerCase(), v = S.visit; S.chat.push({t: q, me: 1});
  const cat = CATS[S.g].find(c => l.includes(c.label.toLowerCase().replace(/s$/, '')) && c.cat !== 'hair');
  const hits = Object.values(SVC).filter(s => s.g === S.g && l.split(/\W+/).filter(w => w.length > 3 && !['what', 'much', 'does', 'cost', 'price', 'have', 'with'].includes(w)).some(w => s.n.toLowerCase().includes(w.replace(/s$/, ''))));
  if (/next visit|my (visit|booking|appointment)/.test(l)) say(v && v.status !== 'closed' ? `You are booked for ${dl(v.day)} at ${tm(v.start)} with ${STAFF[segs(v)[0].sty].n}.` : 'You have no booking yet. Tap Book to choose a time.');
  else if (/open|hour|timing|sunday|monday/.test(l)) say('We are open Tuesday to Sunday, 10:00 AM to 8:00 PM. Mondays are by appointment.');
  else if (/park|valet|car/.test(l)) say(on('valet') ? 'Yes. Ask for the valet from your booking, and we will meet you at the door.' : 'Please call the front desk and we will help you with parking.');
  else if (/bridal|wedding|groom|bride/.test(l)) say('Bridal packages start from ₹25,000 and groom packages from ₹12,000. Ask for a call and our team will plan it with you.');
  else if (/person|human|talk|call/.test(l)) { S.calls.push({n: S.name, ph: S.phone, o: 'Chat question', d: '', w: 'Now', pk: '', chat: 1, st: 'new'}); say('I have passed this to the front desk. Someone will call you shortly.'); toast('Chat handed over', 'desk'); }
  else if (cat) { const a = cat.ids.map(i => SVC[i]).sort((x, y) => x.ps[0] - y.ps[0]); say(`${cat.label} start at ${rs(a[0].ps[0])} for ${a[0].n} and go up to ${rs(Math.max(...a.flatMap(x => x.ps)))}. You can see all ${a.length} under Book.`); }
  else if (hits.length) say(hits.slice(0, 4).map(s => `${s.n}: ${prange(s)}`).join('\n'));
  else say('I am not sure about that one. Shall I ask someone at the front desk to call you?');
}

/* ---------- guided story ---------- */
const V = () => S.visit || {}, asking = () => S.visit && S.visit.items.some(i => i.st === 'ask');
const styN = () => S.visit ? STAFF[segs(S.visit)[0].sty].n : 'The stylist';
const STAGES = ['Book', 'Arrive', 'In the chair', 'Café', 'Bill', 'Leave', 'Owner’s view'];
const HINTS = [
  {s: 0, r: 'customer', if: () => !S.signed, x: () => 'Arjun opens the app and signs in', hot: ['signin'], do: () => A.signin()},
  {s: 0, r: 'customer', if: () => !S.visit, x: () => 'Arjun books a hair cut and pays', hot: ['pay|UPI', 'book|now', 'to|review', 'slot|960', 'to|time', 'to|who', 'svc|m:hair-cut', 'to|services'], do: () => { S.g = 'm'; S.draft = newDraft(); S.draft.items['m:hair-cut'] = 1; S.draft.day = S.day; for (let t = Math.ceil((S.t + 15) / 30) * 30; t < 1200; t += 30) if (plan(S.draft, t)) { S.draft.start = t; break; } commit('UPI', dTotal(S.draft)); }},
  {s: 1, r: 'customer', c: 'visit', if: () => on('valet') && V().status === 'booked' && !V().valet, x: () => 'Arjun asks for the valet', hot: ['valet', 'sheet|valet', 'to|visit'], do: () => A.valet()},
  {s: 1, r: 'valet', if: () => V().valet === 'asked', x: () => 'The valet takes the key and parks the car', hot: ['vpark'], do: () => A.vpark()},
  {s: 1, r: 'desk', if: () => V().status === 'booked', x: () => 'The front desk checks Arjun in', hot: ['checkin|' + 'ID', 'sel|ID'], do: () => A.checkin(S.visit.id)},
  {s: 2, r: 'stylist', if: () => V().status === 'arrived', x: () => `${styN()} sees the client’s history and starts`, hot: ['start|ID'], do: () => A.start(S.visit.id)},
  {s: 2, r: 'stylist', if: () => asking() === false && V().status === 'inservice' && !S.visit.items.some(i => i.by), x: () => `${styN()} suggests a beard trim`, hot: ['ask|m:beard-trim', 'adds|ID'], do: () => { S.ss = {v: S.visit.id}; A.ask(S.visit.items.some(i => i.id === 'm:beard-trim') ? RW : 'm:beard-trim'); }},
  {s: 2, r: 'customer', c: 'visit', if: () => asking(), x: () => 'Arjun sees it straight away, says yes and pays', hot: ['pay|UPI', 'approve|pay'], do: () => { A.approve('pay'); if (S.sheet) A.pay('UPI'); }},
  {s: 3, r: 'customer', if: () => on('cafe') && V().status === 'inservice' && !V().cafe, x: () => 'Arjun orders a coffee to the chair', hot: ['cafeorder|here', 'cafeorder', 'cadd|filter', 'to|cafe'], do: () => { S.cafe = {filter: 1}; A.cafeorder('here'); }},
  {s: 3, r: 'cafe', if: () => (V().cafe || []).some(o => o.st !== 'served') && V().status !== 'closed', x: () => 'The café makes it and serves it', hot: ['cafenext|0'], do: () => { const i = S.visit.cafe.findIndex(o => o.st !== 'served'); while (S.visit.cafe[i].st !== 'served') A.cafenext(i); }},
  {s: 4, r: 'stylist', if: () => V().status === 'inservice', x: () => `${styN()} finishes, and the desk is told`, hot: ['finish|ID'], do: () => A.finish(S.visit.id)},
  {s: 4, r: 'desk', if: () => V().status === 'done', x: () => 'The front desk settles the bill and sends the invoice', hot: ['bill|ID', 'sel|ID'], do: () => A.bill(S.visit.id)},
  {s: 5, r: 'valet', if: () => V().valet === 'called', x: () => 'The valet already knows, and brings the car', hot: ['vbring'], do: () => A.vbring()},
  {s: 5, r: 'customer', c: 'feedback', if: () => on('feedback') && V().status === 'closed' && !V().fb, x: () => 'Arjun rates the visit', hot: ['sendfb'], do: () => A.sendfb()},
  {s: 6, r: 'owner', if: () => true, x: () => 'The owner sees the whole day, already updated', hot: []}];
const hint = () => HINTS.find(h => h.if());
function show(h) { A.role(h.r); if (h.c) A.to(h.c); if (h.r === 'desk') { S.dt = 'day'; S.sel = S.visit.id; S.dd = S.visit.day; } if (h.r === 'stylist') { S.st = 'today'; S.sty = segs(S.visit)[0].sty; } }
function jump(n) { S = fresh(S.feat); let i = 0; while (hint().s < n && i++ < 40) hint().do(); S.toast = null; show(hint()); }

const tick = o => `<span class="tick ${o ? 'on' : ''}">${ic('ok')}</span>`;
const lines = v => v.items.filter(i => i.st === 'ok').map(i => `<div class="li"><span>${esc(i.name)}${i.sty ? `<br><small>${STAFF[i.sty].n}${i.extra ? ', added in the chair' : ''}</small>` : i.k === 'cafe' ? '<br><small>Café</small>' : ''}</span><span class="n">${i.p ? rs(i.p) : 'Free'}</span></div>`).join('') + (v.disc ? `<div class="li"><span>Offer</span><span class="n">−${rs(v.disc)}</span></div>` : '');
const ST = {booked: 'Booked', arrived: 'Arrived', inservice: 'In the chair', done: 'Ready to bill', closed: 'Paid and closed', cancelled: 'Cancelled'};
const shot = p => `<img class="shot" src="img/shop/${p.id}.webp" alt="" loading="lazy">`, dish = (id, c = '') => `<img class="dish ${c}" src="img/cafe/${id}.jpg" alt="" loading="lazy">`;
const PAST = [[28, 'Hair Cut, Beard Trim', 'Zubair', 750], [61, 'Hair Cut', 'Zubair', 450], [95, 'Hair Spa, Beard Trim', 'Rifakat', 1300]];
const stepper = (a, id, q) => `<span class="row" style="gap:4px"><button class="chip" aria-label="Fewer" ${act(a, id, -1)}>−</button><b class="n" style="width:26px;text-align:center">${q}</b><button class="chip" aria-label="More" ${act(a, id, 1)}>+</button></span>`;
function invHtml(v) {
  const no = invoices().find(i => i.id === v.id)?.no || 'JR-draft', t = total(v), x = t / 1.05;
  return `<div class="card"><div class="sb"><h3>Javed &amp; Rizwan</h3><b class="n">${no}</b></div><small>Kowdiar, Trivandrum 695003<br>${esc(v.name)}, ${dl(v.day, {day: 'numeric', month: 'long', year: 'numeric'})}</small><div style="margin-top:12px">${lines(v)}</div><div class="tot"><span>Total</span><span class="n">${rs(t)}</span></div><small><span class="li"><span>Taxable value</span><span class="n">${rs2(x)}</span></span><span class="li"><span>CGST 2.5%</span><span class="n">${rs2(x * .025)}</span></span><span class="li"><span>SGST 2.5%</span><span class="n">${rs2(x * .025)}</span></span></small>${v.paid.map(p => `<div class="li"><span>Paid by ${p.m}</span><span class="n">${rs(p.amt)}</span></div>`).join('')}</div>`;
}
const hic = k => ic(k === 'togo' ? 'bag' : 'cup');
const kit = o => { const food = o.its.some(x => ['Sandwiches', 'Bakes'].includes(x.g)), drink = o.its.some(x => ['Coffee', 'Tea and coolers'].includes(x.g)); return (o.how === 'togo' ? [food && 'food box', drink && 'cup with lid', 'napkins', 'paper bag'] : ['tray', food && 'plate and cutlery', drink && 'cup and saucer', 'napkin']).filter(Boolean).join(', '); };
function custSheet() {
  const s = S.sheet; if (!s) return '';
  const x = s.t === 'pay' ? `<div class="sb"><h2>Pay ${rs(s.amt)}</h2><button class="lnk" ${act('noSheet')}>Close</button></div><div class="list" style="margin-top:8px">${[['UPI', 'Google Pay, PhonePe or any UPI app'], ['Card', 'Credit or debit'], ...(on('wallet') && s.why !== 'top' ? [['Wallet', `Balance ${rs(S.wallet)}`]] : [])].map(([m, l]) => `<button class="sb" ${m === 'Wallet' && S.wallet < s.amt ? 'disabled style="opacity:.45"' : ''} ${act('pay', m)}><span><b>${m}</b><br><small>${l}</small></span><span class="hint">Pay</span></button>`).join('')}</div>`
    : s.t === 'cafe' ? `<div class="sb"><h2>Eating here, or to go?</h2><button class="lnk" ${act('noSheet')}>Close</button></div><div class="how">${[['here', 'Eating here', 'On a tray at your chair, with plates and cutlery'], ['togo', 'To go', 'Packed for you, ready at the front desk']].map(([k, l, t]) => `<button class="card" ${act('cafeorder', k)}>${hic(k)}<b>${l}</b><small>${t}</small></button>`).join('')}</div>`
    : `<div class="sb"><h2>Request the valet</h2><button class="lnk" ${act('noSheet')}>Close</button></div><div class="st" style="margin-top:10px"><label class="fld">Car number<input id="car" value="${esc(S.car)}" autocomplete="off"></label><button class="btn" ${act('valet')}>Meet me at the door</button></div>`;
  return `<div class="veil"><div class="sheet">${x}</div></div>`;
}
/* ---------- customer web app ---------- */
const tab = (o, a, l) => `<button class="${o ? 'on' : ''}" ${a}>${l}</button>`;
const head = (t, b, sub = '') => `<div class="ph">${b ? `<button ${act('to', b)} aria-label="Back" class="bk">${ic('back')}</button>` : ''}<div><h1>${t}</h1>${sub ? `<p class="s">${sub}</p>` : ''}</div></div>`;
const STEP = ['Services', 'Stylist', 'Time', 'Pay'];
const bar = n => `<ol class="stepper">${STEP.map((l, i) => `<li class="${i + 1 <= n ? 'on' : ''}">${l}</li>`).join('')}</ol>`;
const face = (k, c = '') => `<img class="face ${c}" src="${IMG[k]}" alt="${STAFF[k].n}">`;
function summary() {
  const d = S.draft, ids = dAll(); if (!ids.length) return '<h2>Your visit</h2><p class="s">Pick a service to begin.</p>';
  const its = dItems(d, d.start != null ? plan(d, d.start) : null), x = dDisc(d);
  return `<h2>Your visit</h2>${d.start != null ? `<p>${dn(d.day)}, ${tm(d.start)}</p>` : `<p class="s">${sum(ids, i => SVC[i].m)} minutes in all</p>`}<div>${its.map(i => `<div class="li"><span>${esc(i.name)}${i.sty && i.sty !== 'any' ? `<br><small>${STAFF[i.sty].n}</small>` : ''}</span><span class="n">${i.p ? rs(i.p) : 'Free'}</span></div>`).join('')}${x ? `<div class="li"><span>${esc(S.offer.t)}</span><span class="n">−${rs(x)}</span></div>` : ''}<div class="tot"><span>Total</span><span class="n">${rs(sum(its, i => i.p) - x)}</span></div><small>GST included</small></div>`;
}
const C = {
  welcome: () => ({bare: 1, html: `<div class="welcome dark" style="background-image:linear-gradient(90deg,#000000f2 12%,#00000055 62%,#00000022),url(${IMG.hero})"><div class="wl st"><img src="${LOGO.white}" alt="Javed &amp; Rizwan" style="width:124px;display:block"><h1 class="big">Presence, refined.</h1><p>Hair and beauty studio, Kowdiar, Trivandrum</p><div class="sgn"><label class="fld">Name<input id="nm" value="${esc(S.name)}" autocomplete="off"></label><label class="fld">Mobile number<input id="ph" value="${esc(S.phone)}" autocomplete="off" inputmode="tel"></label><button class="btn" ${act('signin')}>Continue</button></div></div></div>`}),
  home() {
    const v = S.visit, open = v && v.status !== 'closed';
    const more = [['bridal', 'bridal', 'tel', 'Bridal and groom', 'Packages and a call with us'], ['shop', 'shop', 'bag', 'Shop', 'Care to take home'], ['cafe', 'cafe', 'cup', 'Café', 'Brought to your chair'], ['wallet', 'wallet', 'wal', 'Wallet', `Balance ${rs(S.wallet)}`], ['chat', 'chat', 'chat', 'Ask us', 'Quick answers, any time']].filter(t => on(t[0]));
    const cards = [
      on('offers') && S.offer && !S.offer.used ? `<div class="card"><h3>${esc(S.offer.t)}</h3><p>${rs(S.offer.d)} off your next visit. It comes off when you book.</p><button class="lnk" ${act('to', 'services')}>Use it</button></div>` : '',
      on('offers') && S.reward && !S.reward.used ? `<div class="card"><h3>A free head massage</h3><p>Your thank-you for four visits. Use it by ${S.reward.till}.</p><button class="lnk" ${act('usereward')}>Book it</button></div>` : on('offers') && !S.reward ? `<div class="card"><h3>3 of 4 visits</h3><p>Your next visit earns a free service.</p><div class="steps" style="margin-top:14px">${[1, 2, 3, 4].map(i => `<i class="${i < 4 ? 'on' : ''}" style="height:6px"></i>`).join('')}</div></div>` : '',
      `<div class="card"><h3>Last time</h3><p>${S.old.length || (v && !open) ? esc(okItems(open ? S.old[S.old.length - 1] : v).map(i => i.name).join(', ')) : `${PAST[0][1]} with ${PAST[0][2]}, ${PAST[0][0]} days ago`}</p><button class="lnk" ${act('to', 'visits')}>All visits</button></div>`].filter(Boolean);
    return {hero: `<div class="hero dark" style="background-image:linear-gradient(90deg,#000000f0 8%,#00000066 60%,#00000022),url(${IMG.hero})"><div class="in"><h1 class="big">Hello, ${esc(first(S.name))}</h1>
      ${open ? `<div class="card nextv light"><div class="row">${av(segs(v)[0].sty)}<div class="g1"><b>${v.status === 'booked' ? `${dn(v.day)}, ${tm(v.start)}` : ST[v.status]}</b><br><small>${esc(v.items.filter(i => i.k === 'svc' && i.st === 'ok').map(i => i.name).join(', '))} with ${segs(v).map(s => STAFF[s.sty].n).join(' and ')}</small></div><button class="btn a" ${act('to', 'visit')}>View my visit</button></div></div>` : `<p>Unhurried hair and beauty in Kowdiar. Open Tuesday to Sunday, 10 AM to 8 PM.</p><button class="btn a" ${act('to', 'services')}>Book a visit</button>`}</div></div>`,
      html: `<div class="grid3">${cards.join('')}</div><h2 class="mt">Book with</h2><div class="team">${SK.map(k => `<button ${act('with', k)}>${face(k)}<b>${STAFF[k].n}</b><small>${STAFF[k].role}</small></button>`).join('')}</div>${more.length ? `<h2 class="mt">At the studio</h2><div class="bento">${more.map(([, a, i, n, t]) => `<button class="tile t-${a} ${a === 'bridal' || a === 'wallet' ? 'dark' : ''}" ${a === 'bridal' ? `style="background-image:linear-gradient(0deg,#000000d9,#00000000 60%),url(${IMG.bride})"` : ''} ${act('to', a)}>${ic(i)}<span><b>${n}</b><br><small>${t}</small></span></button>`).join('')}</div>` : ''}<p class="s mt">Thejas Golf Links Road, Kowdiar, Trivandrum 695003. 0471 358 0547</p>`};
  },
  services() {
    const d = S.draft, cur = CATS[S.g].find(c => c.cat === S.cat) || CATS[S.g][0], n = dAll().length;
    return {html: `${bar(1)}${head('Choose services', '', 'Pick one or more. Mix hair and skin in one visit.')}<div class="menu"><div><div class="seg">${[['m', 'Men'], ['w', 'Women']].map(([k, l]) => tab(S.g === k, act('g', k), l)).join('')}</div><div class="cats" id="cats">${CATS[S.g].map(c => tab(c === cur, act('cat', c.cat), c.label)).join('')}</div></div>
    <div><div class="svcs">${cur.ids.map(id => { const v = SVC[id], o = d.items[id], f = FOUNDER[id], L = d.len[id] || 0; return `<div class="svc ${o ? 'on' : ''}"><button class="row" aria-pressed="${!!o}" ${act('svc', id)}><span class="tick ${o ? 'on' : ''}">${ic('ok')}</span><span class="g1"><b>${v.n}</b><br><small>${v.m} min${f ? `, ${rs(Object.values(f)[0])} with ${Object.keys(f).map(k => STAFF[k].n).join(' or ')}` : ''}${v.note ? '. ' + v.note : ''}</small></span><span class="n">${o && v.lens ? rs(v.ps[L]) : prange(v)}</span></button>
      ${o && v.lens ? `<div class="row lens">${v.lens.map((l, i) => v.ps[i] ? `<button class="chip ${L === i ? 'on' : ''}" ${act('len', id, i)}>${l}</button>` : '').join('')}</div>` : ''}</div>`; }).join('')}</div></div></div>`,
      side: summary() + (d.reward ? `<button class="lnk" ${act('dropreward')}>Remove the free head massage</button>` : ''), mhide: 1, btn: `<button class="btn" ${n ? '' : 'disabled'} ${act('to', 'who')}>${n ? 'Choose a stylist' : 'Pick at least one service'}</button>`};
  },
  who() {
    const d = S.draft;
    return {html: `${bar(2)}${head('Choose who', 'services')}${['H', 'S'].map(g => { const ids = dAll().filter(i => grp(i) === g); if (!ids.length) return ''; const c = able(g, [...new Set(ids.map(i => SVC[i].cat))]);
      return `<p class="mb">For ${ids.map(i => SVC[i].n).join(', ')}</p><div class="whos"><button class="who ${d[g] === 'any' ? 'on' : ''}" ${act('who', g, 'any')}><span class="face any">${ic('ppl')}</span><span class="g1"><b>Anyone free</b><br><small>We assign the right person for your time</small></span>${tick(d[g] === 'any')}</button>
      ${c.map(k => { const ex = ids.filter(i => (FOUNDER[i] || {})[k]); return `<button class="who ${d[g] === k ? 'on' : ''}" ${act('who', g, k)}>${face(k)}<span class="g1"><b>${STAFF[k].n}</b><br><small>${STAFF[k].role}<br>${ex.length ? ex.map(i => `${SVC[i].n} ${rs(FOUNDER[i][k])}`).join(', ') : STAFF[k].does}</small></span>${tick(d[g] === k)}</button>`; }).join('')}</div>`; }).join('')}`,
      side: summary(), mhide: 1, btn: `<button class="btn" ${act('to', 'time')}>Choose a time</button>`};
  },
  time() {
    const d = S.draft; if (d.day == null) d.day = S.day; const skip = S.move ? S.visit.id : null, sl = [];
    for (let t = 600; t < 1200; t += 30) sl.push(t);
    const closed = dt(d.day).getDay() === 1 && d.day !== S.day, ok = sl.filter(t => !(d.day === S.day && t < S.t + 15));
    const G = [['Morning', t => t < 720], ['Afternoon', t => t >= 720 && t < 1020], ['Evening', t => t >= 1020]];
    return {html: `${S.move ? '' : bar(3)}${head(S.move ? 'Move your visit' : 'Choose a time', S.move ? 'visit' : 'who')}<div class="days" id="days">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => S.day + i).map(i => `<button class="chip ${d.day === i ? 'on' : ''}" ${act('day', i)}>${dn(i) === dl(i) ? dl(i, {weekday: 'short'}) : dn(i)}<br><b>${dl(i, {day: 'numeric', month: 'short'})}</b></button>`).join('')}</div>
    ${closed ? `<div class="card" style="margin-top:20px"><b>Mondays are by appointment</b><p>Call 0471 358 0547 and we will open the diary for you.</p></div>` : `<div class="grid3" style="margin-top:22px">${G.map(([l, f]) => { const a = ok.filter(f); return a.length ? `<div><h3>${l}</h3><div class="slots">${a.map(t => `<button class="chip n ${d.start === t ? 'on' : ''}" ${plan(d, t, d.day, skip) ? '' : 'disabled'} ${act('slot', t)}>${tm(t)}</button>`).join('')}</div></div>` : ''; }).join('')}</div>`}`,
      side: summary(), mhide: 1, btn: S.move ? `<button class="btn" ${d.start == null ? 'disabled' : ''} ${act('domove')}>Move my visit</button>` : `<button class="btn" ${d.start == null ? 'disabled' : ''} ${act('to', 'review')}>Review and pay</button>`};
  },
  review() {
    const d = S.draft, pl = plan(d, d.start); if (!pl) { d.start = null; S.c = 'time'; return C.time(); }
    const its = dItems(d, pl), t = dTotal(d), x = dDisc(d);
    return {html: `${bar(4)}${head('Review and pay', 'time')}<h2>${dl(d.day, {weekday: 'long', day: 'numeric', month: 'long'})}, ${tm(d.start)}</h2><div class="whos" style="margin:16px 0">${Object.entries(pl).map(([g, k]) => `<div class="who">${face(k)}<span><b>${STAFF[k].n}</b><br><small>${d[g] === 'any' ? 'Assigned for you' : STAFF[k].role}</small></span></div>`).join('')}</div><p>Thejas Golf Links Road, Kowdiar. We confirm on WhatsApp and email, and remind you the day before.</p>${its.some(i => i.from) ? '<p style="margin-top:10px">The final price depends on hair length and condition. You approve any change first.</p>' : ''}`,
      side: summary(), btn: `<div class="st"><button class="btn" ${act('book', t - x ? 'now' : 'later')}>${t - x ? 'Pay ' + rs(t - x) + ' now' : 'Confirm booking'}</button>${on('offers') && S.dep && t >= 5000 ? `<button class="btn o" ${act('book', 'dep')}>Pay a ${rs((t - x) * .2)} deposit</button>` : t - x ? `<button class="btn o" ${act('book', 'later')}>Pay at the studio</button>` : ''}</div>`};
  },
  done() {
    const v = S.visit; return {hero: `<div class="hero low dark" style="background-image:linear-gradient(90deg,#000000e6,#00000040),url(${IMG.spa})"><div class="in"><div class="okmark">${ic('ok')}</div><h1 class="big">You’re booked</h1><p>${dl(v.day, {weekday: 'long', day: 'numeric', month: 'long'})}, ${tm(v.start)}</p></div></div>`,
      html: `<div class="whos">${segs(v).map(s => `<div class="who">${face(s.sty)}<span><b>${STAFF[s.sty].n}</b><br><small>${s.names.join(', ')}<br>${tm(s.start)} to ${tm(s.end)}</small></span></div>`).join('')}</div><p class="mt mb">Confirmation sent on WhatsApp and email. We will remind you the day before.</p><button class="btn a" ${act('to', 'visit')}>See my visit</button>`};
  },
  visit() {
    const v = S.visit; if (!v) return C.visits(); const ask = v.items.map((i, n) => [i, n]).filter(([i]) => i.st === 'ask'), od = ['booked', 'arrived', 'inservice', 'done', 'closed'].indexOf(v.status), d = due(v), at = sum(ask, ([i]) => i.p);
    return {html: `${head('Your visit', 'home', `${dl(v.day, {weekday: 'long', day: 'numeric', month: 'long'})}, ${tm(v.start)}`)}<ol class="stepper">${['Booked', 'Arrived', 'In the chair', 'Bill', 'Done'].map((l, i) => `<li class="${i <= od ? 'on' : ''}">${l}</li>`).join('')}</ol>
    ${ask.length ? `<div class="card askc"><div class="row">${face(ask[0][0].by)}<h2>${STAFF[ask[0][0].by].n} suggests</h2></div>${ask.map(([i, n]) => `<div class="li"><span><b>${esc(i.name)}</b><br><small>${i.dur ? `About ${i.dur} more minutes` : i.k === 'product' ? 'To take home' : 'Final price for your hair'}</small></span><span class="n">${rs(i.p)}<br><button class="lnk" ${act('nope', n)}>No thanks</button></span></div>`).join('')}<div class="row wrap"><button class="btn a" ${act('approve', 'pay')}>Yes, and pay ${rs(d + at)}</button><button class="btn o a" ${act('approve', 'later')}>Yes, pay at the end</button></div></div>` : ''}
    <div class="whos">${segs(v).map(s => `<div class="who">${face(s.sty)}<span><b>${STAFF[s.sty].n}</b><br><small>${s.names.join(', ')}<br>${tm(s.start)} to ${tm(s.end)}</small></span></div>`).join('')}</div>
    <div class="two mt">${on('valet') && v.status !== 'closed' && !v.valet ? `<button class="card row" ${act('sheet', 'valet')}>${ic('car')}<span class="g1"><b>Request the valet</b><br><small>We meet you at the door</small></span></button>` : ''}
    ${v.valet ? `<div class="card row">${ic('car')}<span class="g1"><b>${{asked: 'The valet is expecting you', parked: 'Parked in bay 3', called: 'Your car is on its way', ready: 'Your car is at the door'}[v.valet]}</b><br><small>${esc(S.car)}</small></span></div>` : ''}
    ${on('cafe') && v.status !== 'closed' ? `<button class="card row" ${act('to', 'cafe')}>${ic('cup')}<span class="g1"><b>Order from the café</b><br><small>${v.cafe ? v.cafe.map(o => `${o.its.map(i => i.n).join(', ')}: ${o.gave ? 'handed over' : o.how === 'togo' ? {new: 'sent, to go', making: 'being packed to go', served: 'ready at the front desk'}[o.st] : {new: 'sent', making: 'being made', served: 'served'}[o.st]}`).join('. ') : 'Brought to your chair, added to your bill'}</small></span></button>` : ''}</div>
    ${v.status === 'booked' ? `<div class="row wrap mt"><button class="btn o a" ${act('moveit')}>Change time</button><button class="btn o a" ${act('cancel', v.id)}>Cancel visit</button></div>` : ''}`,
      side: `<h2>Bill</h2><div>${lines(v)}<div class="tot"><span>Total</span><span class="n">${rs(total(v))}</span></div><div class="li"><span>Paid</span><span class="n">${rs(paid(v))}</span></div>${d > 0 ? `<div class="li"><b>To pay</b><b class="n">${rs(d)}</b></div>` : ''}</div>`,
      btn: d > 0 && v.status !== 'closed' && !ask.length ? `<button class="btn" ${act('paydue')}>Pay ${rs(d)} now</button>` : v.status === 'closed' ? `<button class="btn" ${act('inv', v.id)}>View invoice</button>` : ''};
  },
  visits: () => ({nar: 1, html: `${head('Your visits')}<div class="list">${[...(S.visit ? [S.visit] : []), ...S.old].map(v => `<button class="sb" ${v.status === 'closed' ? act('inv', v.id) : act('to', 'visit')}><span><b>${dl(v.day, {day: 'numeric', month: 'short', year: 'numeric'})}</b><br><small>${esc(okItems(v).map(i => i.name).join(', '))}</small></span><span class="hint">${v.status === 'closed' ? 'Invoice' : ST[v.status]}</span></button>`).join('')}
    ${PAST.map(p => `<div class="sb"><span><b>${dl(-p[0], {day: 'numeric', month: 'short', year: 'numeric'})}</b><br><small>${p[1]}, with ${p[2]}</small></span><span class="n">${rs(p[3])}</span></div>`).join('')}</div><div class="row wrap mt"><button class="btn a" ${act('to', 'services')}>Book again</button>${on('shop') && S.orders.length ? `<button class="btn o a" ${act('to', 'orders')}>Store orders</button>` : ''}</div>`}),
  receipt() { const v = live().find(x => x.id === S.inv) || S.visit; return {nar: 1, html: head('Invoice', 'visits') + invHtml(v)}; },
  messages: () => ({nar: 1, html: `${head('Messages', 'home', 'Sent on WhatsApp, with invoices also on email.')}<div class="st">${S.msgs.length ? S.msgs.map(m => `<div class="msg">${esc(m.t)}<br><small>${m.at}</small></div>`).join('') : '<p>Your confirmations and invoices will appear here.</p>'}</div>`}),
  shop: () => { const c = Object.entries(S.cart); return {html: `${head('Shop', '', 'Salon favourites to take home. Collect at the front desk.')}<div class="prods">${PRODUCTS.map(p => `<div class="prod">${shot(p)}<span><b>${p.n}</b><br><span class="n">${rs(p.p)}</span></span>${S.stock[p.id] < 1 ? '<small>Out of stock</small>' : S.cart[p.id] ? stepper('cart', p.id, S.cart[p.id]) : `<button class="btn o" ${act('cart', p.id)}>Add</button>`}</div>`).join('')}</div><p class="s mt">Sample prices. Product photos from <a href="https://world.openbeautyfacts.org">Open Beauty Facts</a> contributors, CC BY-SA 3.0, backgrounds removed.</p>`,
    side: `<h2>Basket</h2>${c.length ? `<div>${c.map(([id, q]) => { const p = PRODUCTS.find(x => x.id === id); return `<div class="li"><span>${p.n} × ${q}</span><span class="n">${rs(p.p * q)}</span></div>`; }).join('')}<div class="tot"><span>Total</span><span class="n">${rs(cartTotal())}</span></div></div>` : '<p class="s">Your basket is empty.</p>'}`, mhide: 1, btn: c.length ? `<button class="btn" ${act('checkout')}>Pay ${rs(cartTotal())}</button>` : ''}; },
  orders: () => ({nar: 1, html: `${head('Store orders', 'shop')}<div class="st">${S.orders.map(o => `<div class="card"><div class="sb"><b>${{new: 'Being packed', ready: 'Ready to collect', collected: 'Collected'}[o.st]}</b><span class="n">${rs(o.amt)}</span></div><p class="s">${o.its.map(i => `${i.n} × ${i.q}`).join(', ')}</p></div>`).join('')}</div>`}),
  wallet: () => ({html: `${head('Wallet', '', 'Use it for services, products and the café.')}<div class="grid3 wal"><div class="card bal dark"><div><small>Balance</small><div class="bn n">${rs(S.wallet)}</div></div><img src="${LOGO.white}" alt=""></div>
    ${[[10000, 15000], [20000, 35000]].map(([a, b]) => `<div class="card st"><h2>Pay ${rs(a)}</h2><p>Get ${rs(b)} to spend</p><button class="btn o" ${act('top', a)}>Add ${rs(a)}</button></div>`).join('')}</div>
    <h2 class="mt">Share with family</h2><div class="list"><div class="sb"><span><b>Nikhil Nair</b><br><small>${S.fam ? `${rs(S.fam)} shared` : 'Nothing shared yet'}</small></span><button class="btn o a" ${S.wallet >= 500 ? '' : 'disabled'} ${act('gift')}>Send ₹500</button></div></div>`}),
  cafe() {
    const v = S.visit, can = v && v.status !== 'closed', e = Object.entries(S.cafe).map(([id, q]) => [CAFE.find(c => c.id === id), q]), t = sum(e, ([c, q]) => c.p * q);
    return {html: `${head('Café', can ? 'visit' : 'home', can ? 'Brought to your chair and added to your bill.' : 'Order once you have a visit booked.')}${[...new Set(CAFE.map(c => c.g))].map(g => `<h2 class="gh">${g}</h2><div class="dishes">${CAFE.filter(c => c.g === g).map(c => `<div class="dc">${dish(c.id)}<b>${c.n}</b><div class="df"><span class="n">${rs(c.p)}</span>${S.cafe[c.id] ? stepper('cadd', c.id, S.cafe[c.id]) : `<button class="btn o a" aria-label="Add ${c.n}" ${can ? '' : 'disabled'} ${act('cadd', c.id)}>Add</button>`}</div></div>`).join('')}</div>`).join('')}<p class="s mt">Sample menu. Banana bread photo by Shisma, CC BY 4.0.</p>`,
      side: `<h2>Your order</h2>${t ? `<div>${e.map(([c, q]) => `<div class="li"><span>${c.n} × ${q}</span><span class="n">${rs(c.p * q)}</span></div>`).join('')}<div class="tot"><span>Total</span><span class="n">${rs(t)}</span></div></div>` : '<p class="s">Nothing added yet.</p>'}`, mhide: 1,
      btn: t ? `<button class="btn" ${act('cafeorder')}>Order, ${rs(t)} on my bill</button>` : can ? '' : `<button class="btn" ${act('to', 'services')}>Book a visit</button>`};
  },
  bridal: () => ({hero: `<div class="hero tall dark" style="background-position:50% 12%;background-image:linear-gradient(90deg,#000000d9,#00000000 60%),url(${IMG.bride})"><div class="in"><h1 class="big">For the day you’ll remember forever</h1></div></div>`,
    html: `${[['Bride', PACKS.w], ['Groom', PACKS.m]].map(([l, a]) => `<h2 class="mb">${l}</h2><div class="grid3 mbl">${a.map(p => `<div class="card"><h3>${p[0]}</h3><p class="price n">${p[1]}</p><small>${p[2]}</small></div>`).join('')}</div>`).join('')}`,
    side: `<h2>Talk it through with us</h2><label class="fld">Occasion<select id="bo">${['Wedding', 'Engagement', 'Reception', 'Groom'].map(o => `<option ${S.bf.o === o ? 'selected' : ''}>${o}</option>`).join('')}</select></label><label class="fld">Date of the event<input type="date" id="bd" value="${esc(S.bf.d)}"></label><label class="fld">Best time to call<select id="bw">${['Morning', 'Afternoon', 'Evening'].map(o => `<option ${S.bf.w === o ? 'selected' : ''}>${o}</option>`).join('')}</select></label>`, btn: `<button class="btn" ${act('callme')}>Ask for a call</button>`}),
  called: () => ({nar: 1, html: `${head('Request sent')}<p class="mb">We will call you on ${esc(S.phone)} in the ${S.bf.w.toLowerCase()} about your ${S.bf.o.toLowerCase()}.</p><button class="btn a" ${act('to', 'home')}>Done</button>`}),
  chat: () => ({nar: 1, html: `${head('Ask us')}<div class="st"><div class="msg">Hello ${esc(first(S.name))}, how can I help?</div>${S.chat.map(m => `<div class="msg ${m.me ? 'me' : ''}">${esc(m.t)}</div>`).join('')}</div>
    <div class="qs">${['When is my next visit?', 'Are you open on Sunday?', 'What does a facial cost?', 'Talk to a person'].map(q => `<button class="chip" ${act('say', q)}>${q}</button>`).join('')}</div><form id="cf" class="row"><label class="fld g1"><input id="cq" aria-label="Your question" placeholder="Type a question" autocomplete="off" style="margin:0"></label><button class="btn a">Send</button></form>`}),
  feedback() { const v = S.visit; return {html: `${head('How was it?')}<div class="grid3">${[['s', styN()], ['v', 'The service'], ...(v.cafe ? [['c', 'Your ' + v.cafe[0].its[0].n.toLowerCase()]] : []), ...(v.valet === 'ready' ? [['p', 'The valet']] : [])].map(([k, l]) => starRow(k, l)).join('')}</div>${v.valet && v.valet !== 'ready' ? '<p class="s" style="margin-top:14px">We’ll ask about the valet once your car is at the door.</p>' : ''}<label class="fld mt" style="max-width:560px">Anything else?<input id="fbn" value="${esc(S.note)}" placeholder="Optional" autocomplete="off"></label><div class="row wrap mt"><button class="btn a" ${act('sendfb')}>Send feedback</button><button class="btn o a" ${act('inv', v.id)}>View invoice</button></div>`}; },
  thanks: () => ({hero: `<div class="hero low dark" style="background-image:linear-gradient(90deg,#000000e6,#00000040),url(${IMG.spa})"><div class="in"><h1 class="big">Thank you</h1><p>${styN()} and the studio will see your note.</p></div></div>`, html: `${V().valet === 'ready' && S.fb.length && S.fb[S.fb.length - 1].p == null ? `<div class="st mb" style="max-width:420px">${starRow('p', 'How was the valet?')}<button class="btn a" ${act('valfb')}>Send valet rating</button></div>` : ''}<div class="row wrap">${V().valet === 'ready' ? `<div class="card row" style="width:auto">${ic('car')}<b>Your car is at the door</b></div>` : ''}<button class="btn a" ${act('inv', S.visit.id)}>View invoice</button><button class="btn o a" ${act('to', 'home')}>Home</button></div>`})
};
function custPage() {
  const c = C[S.c](), foot = c.btn ? `<div class="foot">${c.btn}</div>` : '';
  if (c.bare) return `<div class="body">${c.html}</div>`;
  const nav = [['home', 'Home'], ['services', 'Book'], ...(on('bridal') ? [['bridal', 'Bridal']] : []), ...(on('shop') ? [['shop', 'Shop']] : []), ...(on('cafe') ? [['cafe', 'Café']] : []), ...(on('wallet') ? [['wallet', 'Wallet']] : []), ['visits', 'Visits'], ...(on('chat') ? [['chat', 'Ask us']] : [])];
  const cur = {who: 'services', time: 'services', review: 'services', done: 'visits', visit: 'visits', receipt: 'visits', orders: 'shop', called: 'bridal'}[S.c] || S.c;
  return `<header class="sh"><button ${act('to', 'home')} aria-label="Home"><img src="${LOGO.black}" alt="Javed &amp; Rizwan"></button><nav class="nav cnav" id="nav">${nav.map(([k, l]) => tab(cur === k, act('to', k), l)).join('')}</nav><button class="ibt" ${act('to', 'messages')} aria-label="Messages">${ic('bell')}</button><span class="me">${esc(first(S.name))}</span></header>
  <div class="body">${c.hero || ''}<div class="in ${c.side ? 'split' : ''} ${c.nar ? 'nar' : ''}"><div>${c.html}</div>${c.side ? `<aside class="card st ${c.mhide ? 'mhide' : ''}">${c.side}<div class="sbtn">${c.btn || ''}</div></aside>` : ''}</div></div>${c.side ? foot : ''}${c.side && foot && ['who', 'time', 'review', 'visit'].includes(S.c) ? '' : `<nav class="tabbar" aria-label="Main">${[['home', 'home', 'Home'], ['services', 'cut', 'Book'], ['visits', 'cal', 'Visits'], ...(on('shop') ? [['shop', 'bag', 'Shop']] : []), ...(on('chat') ? [['chat', 'chat', 'Ask us']] : [])].map(([k, i, l]) => tab(cur === k, act('to', k), ic(i) + l)).join('')}</nav>`}
  ${S.ban ? `<button class="ban" ${act(asking() ? 'to|visit' : 'ban')}><b>Javed &amp; Rizwan, on WhatsApp</b>${esc(S.ban.length > 130 ? S.ban.slice(0, 125) + '…' : S.ban)}</button>` : ''}${custSheet()}`;
}
/* ---------- staff web app ---------- */
const kan = cols => `<div class="kan" style="--k:${cols.length}">${cols.map(([l, a]) => `<section><h3>${l}${a.length ? ` <span class="tag">${a.length}</span>` : ''}</h3>${a.join('') || '<p class="s">None</p>'}</section>`).join('')}</div>`;
const R = {
  stylist() {
    const k = S.sty, me = STAFF[k], list = all(S.day).filter(v => v.status !== 'cancelled' && segs(v).some(s => s.sty === k)).sort((a, b) => a.start - b.start);
    const cur = live().filter(v => v.day === S.day && ['arrived', 'inservice'].includes(v.status) && segs(v).some(s => s.sty === k)).pop();
    const nav = [['today', 'Today'], ...(on('perf') ? [['num', 'My numbers']] : []), ...(on('feedback') ? [['qual', 'My quality']] : [])].map(([t, l]) => tab(S.st === t, act('st', t), l)).join('');
    const who = `<label class="row" style="gap:8px">${av(k, 'sm')}<select id="stysel" aria-label="Signed in as">${SK.map(x => `<option value="${x}" ${x === k ? 'selected' : ''}>${STAFF[x].n}</option>`).join('')}</select></label>`;
    if (S.st === 'num') {
      const p = perStaff(k), m = MONTH[k], lb = BOARD[S.lb] ? S.lb : 'rev', b = board(lb), at = b.find(x => x.k === k).at;
      const g = GOAL[k], now = m + p.rev, left = g - now;
      return {nav, who, html: `<div class="kp"><div><b class="n">${rs(m * .055 + p.inc)}</b>Incentive this month</div><div><b class="n">${CLIENTS[k] + p.n}</b>Clients this month</div><div><b class="n">${rs(m + p.rev)}</b>Revenue this month</div>${on('feedback') ? `<div><b class="n">${ratings(k)}</b>Ratings, ${rating(k)} average</div>` : `<div><b class="n">${p.n}</b>Clients today</div>`}</div>
      <section class="card goal"><div class="sb"><h2>Your goal for ${mon()}</h2><b class="n">${Math.floor(now / g * 100)}%</b></div>${goalBar(k, now)}<div class="sb"><span><b class="n">${rs(now)}</b> of ${rs(g)}</span>${left > 0 ? `<b class="n">${rs(left)} to go</b>` : flag('good', 'Goal reached')}</div></section>
      <div class="cols" style="margin-top:36px"><section><div class="sb"><h2>You are ${ord(at)} of ${SK.length} this month</h2></div><div class="row wrap" style="gap:8px;margin:14px 0 10px">${Object.entries(BOARD).filter(([x]) => x !== 'rt' || on('feedback')).map(([x, [l]]) => `<button class="chip ${lb === x ? 'on' : ''}" aria-pressed="${lb === x}" ${act('lb', x)}>${l}</button>`).join('')}</div><ol class="lb">${b.map(x => `<li class="${x.k === k ? 'on' : ''}"><span class="n">${x.at}</span>${av(x.k, 'sm')}<b class="g1">${x.k === k ? 'You' : STAFF[x.k].n}</b>${x.k === k ? `<span class="n">${lb === 'rev' ? rs(x.v) : lb === 'rt' ? x.v.toFixed(2) : x.v}</span>` : ''}</li>`).join('')}</ol><p class="s" style="margin-top:12px">You see everyone’s place, but only your own figure.</p></section>
      <section><h2>Today</h2><div class="list" style="margin:6px 0 30px"><div class="sb"><span>Clients</span><b class="n">${p.n}</b></div><div class="sb"><span>Revenue</span><b class="n">${rs(p.rev)}</b></div><div class="sb"><span>Added in the chair</span><b class="n">${rs(p.ex)}</b></div><div class="sb"><span>Clocked in</span><b class="n">${me.inn} AM</b></div></div></section></div><p class="s mt">Incentive is 5% of services and 10% of what you add or sell.</p><p class="s" style="margin-top:8px">Sample figures</p>`};
    }
    if (S.st === 'qual') {
      const said = S.fb.filter(f => f.sty === k), up = (rating(k) - TREND[k][0]).toFixed(1), ot = onTime(k);
      const row = (n, w, t) => `<div><div class="sb"><b>${n} of 5</b><small>${w}</small></div><p>${t}</p></div>`;
      return {nav, who, html: `<h1 style="margin-bottom:18px">Your quality</h1><div class="qual"><section class="card"><div class="sb"><h2>Rating</h2><b class="sc n">${rating(k)}</b></div><p class="s">${ratings(k)} ratings. ${up > 0 ? `Up ${up} since ${mon(-5)}` : `Steady since ${mon(-5)}`}</p>${trend(k)}</section>
      <section class="card"><h3>Started on time</h3><b class="sc n">${ot}%</b><div class="meter ${ot >= 85 ? 'good' : 'late'}"><i style="width:${ot}%"></i></div><small>Within ${LEEWAY} minutes of the booked time. Aim: 85%</small></section>
      <section class="card"><h3>Clients who came back</h3><b class="sc n">${BACK[k]}%</b><div class="meter good"><i style="width:${BACK[k]}%"></i></div><small>Booked again within 60 days</small></section></div>
      <h2 style="margin-top:32px">What clients say</h2><div class="list" style="margin-top:8px">${said.slice().reverse().map(f => row(f.s, 'Today', f.note ? esc(f.note) : '<span class="s">No comment left</span>')).join('')}${SAID[k].map(([n, t, d]) => row(n, `${d} ${d > 1 ? 'days' : 'day'} ago`, t)).join('')}</div><p class="s mt">Sample figures</p>`};
    }
    let main = '';
    if (cur) {
      const mine = cur.me, ask = cur.items.filter(i => i.st === 'ask'), hv = cur.items.some(i => i.id === 'm:beard-trim'), adj = cur.items.find(i => i.from) && !cur.items.some(i => i.k === 'adj');
      main = `<div class="card cl"><div class="st"><div class="sb"><h1>${esc(cur.name)}</h1><span class="tag ok">${ST[cur.status]}</span></div><div>${cur.items.filter(i => i.k !== 'cafe').map(i => `<div class="li"><span>${esc(i.name)}</span><span class="tag ${{ok: 'ok', ask: 'warn', no: ''}[i.st]}">${{ok: i.extra ? 'Client said yes' : 'Booked', ask: 'Waiting for client', no: 'Declined'}[i.st]}</span></div>`).join('')}</div>
        ${cur.status === 'arrived' ? `<button class="btn" ${act('start', cur.id)}>Start service</button>` : `<button class="btn" ${act('adds', cur.id)}>Add to this visit</button>${adj ? `<div class="two"><button class="btn o" ${act('adj', cur.id, 500)}>Final price +₹500</button><button class="btn o" ${act('adj', cur.id, 1000)}>Final price +₹1,000</button></div>` : ''}<button class="btn o" ${ask.length ? 'disabled' : ''} ${act('finish', cur.id)}>${ask.length ? 'Waiting for an answer' : 'Finish and send to billing'}</button>`}
        <div class="s"><div class="li"><span>Phone number</span><span>${S.priv.phone ? esc(cur.phone) : 'Hidden from stylists'}</span></div><div class="li"><span>Lifetime spend</span><span>${S.priv.spend ? rs(mine ? sum(PAST, p => p[3]) : 0) : 'Hidden from stylists'}</span></div></div></div>
        <div class="st">${mine ? `<div class="note"><b>Take care</b><p>Sensitive scalp. No menthol oil.</p></div>${hv ? '' : '<div class="note"><b>Worth suggesting</b><p>Beard trim. The last one was 28 days ago.</p></div>'}<div><h3>Last visits</h3>${PAST.map(p => `<div class="li"><span>${p[1]}<br><small>with ${p[2]}</small></span><small class="n">${p[0]} days ago</small></div>`).join('')}</div>` : '<p>First visit, no history yet.</p>'}</div></div>`;
    } else main = '<div class="card"><h2>No one in your chair</h2><p class="s">When the front desk checks in your next client, their history and care notes appear here.</p></div>';
    return {nav, who, html: `<div class="split"><div>${main}</div><aside class="card"><h2>${dl(S.day)}</h2><div class="list">${list.map(v => { const s = segs(v).find(x => x.sty === k); return `<div class="sb"><span><b class="n">${tm(s.start)}</b><br>${esc(v.name)}<br><small>${esc(s.names.join(', '))}</small></span><span class="tag ${v.status === 'closed' ? '' : 'ok'}">${v.status === 'closed' ? 'Done' : ST[v.status]}</span></div>`; }).join('')}</div></aside></div>`};
  },
  valet() {
    const v = S.visit, st = on('valet') && v && v.valet, card = b => [`<div class="card st"><h2 class="n">${esc(S.car)}</h2><p>${esc(v.name)}${v.status === 'booked' ? `, ${dn(v.day).toLowerCase()} at ${tm(v.start)}` : ''}</p>${b}</div>`];
    const L = v?.log || {};
    return {who: 'Valet desk', html: `<h1 class="mb">Cars</h1>${kan([['Expected', st === 'asked' ? card(`<button class="btn" ${act('vpark')}>Parked in bay 3</button>`) : []], ['Parked', st === 'parked' ? card('<p class="s">Bay 3. You will be told when the bill closes.</p><p class="s n">' + (L.key ? `Key taken ${tm(L.key)}, parked in ${mins(L.parked - L.key)}` : '') + '</p>') : []], ['Bring to the door', st === 'called' ? card(`<p><b>The bill is closed.</b></p>${v.log?.called ? `<p class="s n">Called at ${tm(v.log.called)}</p>` : ''}<button class="btn" ${act('vbring')}>Car is at the door</button>`) : []],
      ['Handed back', [...(st === 'ready' ? card(`<p class="s n">At the door ${tm(L.door || S.t)}, ${mins((L.door || S.t) - (L.called || S.t))} after the call</p>`) : []), ...[['KL 22 F 7043', '2:45 PM'], ['KL 01 CD 1180', '1:20 PM']].map(x => `<div class="card sb"><b class="n">${x[0]}</b><small>${x[1]}</small></div>`)]]])}`};
  },
  cafe() {
    const os = (on('cafe') && S.visit?.cafe || []).map((o, i) => ({...o, i})), f = (st, b) => os.filter(o => o.st === st).map(o => { const go = o.how === 'togo'; return `<div class="card st tk"><div class="how1">${hic(o.how)}<b>${go ? 'To go, packed' : 'Here, on a tray'}</b></div><h2>${esc(first(S.name))}</h2><p class="s">${go ? 'Hand over at the front desk' : `Take to ${styN()}’s chair`}</p>${o.its.map(x => `<div class="row">${dish(x.id, 'sm')}<b>${x.n} × ${x.q}</b></div>`).join('')}<p class="s"><b>${go ? 'Pack with' : 'Set with'}:</b> ${kit(o)}</p><p class="s n">${o.gave ? `Handed over ${tm(o.gave)}` : o.done ? `${go ? 'Packed' : 'Served'} ${tm(o.done)}, ${mins(o.done - o.at)} after ordering` : `Ordered ${tm(o.at)}`}</p>${b ? `<button class="btn" ${act('cafenext', o.i)}>${b(go)}</button>` : ''}</div>`; });
    return {who: 'Café counter', html: `<h1 class="mb">Café orders</h1>${kan([['New', f('new', () => 'Start making')], ['Making', f('making', go => go ? 'Packed, at the front desk' : 'Served at the chair')], ['Served', f('served')]])}`};
  },
  desk() {
    const day = S.dd, ap = all(day).filter(v => v.status !== 'cancelled'), v = S.sel && find(S.sel), q = S.calls.filter(c => c.st === 'new').length + S.orders.filter(o => o.st !== 'collected').length;
    const fl = floor(), nav = [['day', 'Day'], ['flow', `Waiting${fl.w.length ? `, ${fl.w.length}` : ''}`], ['ppl', 'Customers'], ...(on('bridal') || on('shop') || on('chat') ? [['q', `To do${q ? `, ${q}` : ''}`]] : [])].map(([t, l]) => tab(S.dt === t, act('dt', t), l)).join('');
    let h = '';
    if (S.dt === 'flow') {
      h += `<div class="cols"><section><h1 class="fh">Waiting now</h1><div class="list">${fl.w.length ? fl.w.map(x => floorRow(x, flag(x.m > 10 ? 'bad' : x.m > 5 ? 'late' : 'good', x.m ? mins(x.m) : 'Just now'))).join('') : '<p>No one is waiting.</p>'}</div><h2 style="margin-top:28px">Running late</h2><div class="list">${lateList(fl)}</div></section>
      <section>${on('feedback') && (on('valet') || on('cafe')) ? `<h2 style="margin-bottom:12px">Client ratings</h2><div class="trio">${on('valet') ? score('Valet', care('p')) : ''}${on('cafe') ? score('Café', care('c')) : ''}</div>` : ''}</section></div><h2 style="margin-top:32px">Average times today</h2><p class="s">Tap a stop to see its times through the day.</p>${stopMap()}<p class="s mt">Sample figures, plus what happens in this demo.</p>`;
    } else if (S.dt === 'ppl') {
      const cs = [{id: 'me', name: S.name, phone: S.phone, last: 'Regular, 3 visits before this one'}, ...S.walk.map(w => ({id: w.id, name: w.name, phone: w.phone, last: 'New customer'})), ...samples(S.day).slice(0, 9).map(s => ({id: s.id, name: s.name, phone: s.phone, last: s.items[0].name}))], c = cs.find(x => x.id === S.cl) || cs[0];
      h += `<div class="cols"><div class="list">${cs.map(x => `<button class="sb" ${act('cl', x.id)}><span><b>${esc(x.name)}</b><br><small>${esc(x.last)}</small></span><span class="hint">${c === x ? 'Open' : ''}</span></button>`).join('')}</div><div class="card st" style="align-self:start"><h2>${esc(c.name)}</h2><p class="n">${esc(c.phone)}</p>${c.id === 'me' ? `<div><b>Take care</b><p>Sensitive scalp. No menthol oil.</p></div><div><b>Recommend next</b><p>Beard trim every three to four weeks, Coco Nourisher head massage.</p></div><div><b>Visits</b>${live().filter(x => x.me).map(x => `<div class="li"><span>${esc(okItems(x).map(i => i.name).join(', '))}</span><small>${dl(x.day)}, ${ST[x.status].toLowerCase()}</small></div>`).join('')}${PAST.map(p => `<div class="li"><span>${p[1]}</span><small>${p[0]} days ago</small></div>`).join('')}</div>${on('wallet') ? `<div class="sb"><b>Wallet</b><span class="n">${rs(S.wallet)}</span></div>` : ''}` : `<p>${esc(c.last)}</p><p class="s">Sample customer</p>`}</div></div>`;
    } else if (S.dt === 'q') {
      h += `<div class="cols"><div><h2>Calls to make</h2><div class="list">${S.calls.length ? S.calls.map((c, i) => `<div class="sb"><span><b>${esc(c.n)}</b>, ${esc(c.ph)}<br><small>${esc(c.o)}${c.d ? ', ' + esc(c.d.split('-').reverse().join('/')) : ''}. Best time: ${esc(c.w.toLowerCase())}</small></span>${c.st === 'new' ? `<button class="btn o a" ${act('callok', i)}>Called</button>` : '<span class="tag ok">Done</span>'}</div>`).join('') : '<p>No calls waiting.</p>'}</div></div>
      ${on('shop') ? `<div><h2>Store orders</h2><div class="list">${S.orders.length ? S.orders.map(o => `<div class="sb"><span><b>${esc(S.name)}</b><br><small>${o.its.map(i => `${i.n} × ${i.q}`).join(', ')}. Paid ${rs(o.amt)} by ${o.m}</small></span>${o.st === 'collected' ? '<span class="tag ok">Collected</span>' : `<button class="btn o a" ${act('ostep', o.id)}>${o.st === 'new' ? 'Packed' : 'Collected'}</button>`}</div>`).join('') : '<p>No orders waiting.</p>'}</div></div>` : ''}</div>`;
    } else {
      h += `<div class="dk ${v ? 'sel' : ''}"><div class="bd"><div class="row" style="margin-bottom:10px"><button class="chip" aria-label="Previous day" ${day <= S.day ? 'disabled' : ''} ${act('dday', -1)}>‹</button><h2>${dn(day) === dl(day) ? dl(day) : dn(day) + ', ' + dl(day)}</h2><button class="chip" aria-label="Next day" ${act('dday', 1)}>›</button><span class="g1"></span><button class="btn a" ${act('walkin')}>Add a customer</button></div>
      <div class="bscroll" id="bs"><div class="board"><div class="hd"></div>${SK.map(k => `<div class="hd">${av(k, 'sm')}${STAFF[k].n}</div>`).join('')}<div class="hrs">${[10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map(x => `<span style="top:${(x - 10) * 78}px">${(x + 11) % 12 + 1} ${x > 11 ? 'PM' : 'AM'}</span>`).join('')}</div>
      ${SK.map(k => `<div class="col">${ap.flatMap(a => segs(a).filter(s => s.sty === k).map(s => `<button class="ap ${a.status} ${a.me ? 'me' : ''} ${S.sel === a.id ? 'sel' : ''}" style="top:${(s.start - 600) * 1.3 + 1}px;height:${Math.max(s.dur * 1.3 - 2, 18)}px" ${act('sel', a.id)}><b>${esc(a.name)}</b>${s.dur > 25 ? `<span>${esc(s.names.join(', '))}</span>` : ''}</button>`)).join('')}</div>`).join('')}
      ${day === S.day && S.t < 1200 ? `<div class="now" style="top:calc(72px + ${(S.t - 600) * 1.3}px)"></div>` : ''}</div></div></div><div class="card st">${v ? deskCard(v) : `<h2>${dn(day)}</h2><div class="list"><div class="sb"><span>Bookings</span><b>${ap.length}</b></div><div class="sb"><span>In the studio now</span><b>${ap.filter(a => ['arrived', 'inservice', 'done'].includes(a.status)).length}</b></div><div class="sb"><span>Still to come</span><b>${ap.filter(a => a.status === 'booked').length}</b></div></div><p class="s">Select a booking to check in, add or bill.</p>`}</div></div>`;
    }
    return {nav, html: h, who: 'Reception'};
  },
  owner() {
    const inv = invoices(), sales = sum(inv, i => i.tot), extra = sum(SK, k => perStaff(k).ex), open = all(S.day).filter(v => !['closed', 'cancelled'].includes(v.status)), low = PRODUCTS.filter(p => S.stock[p.id] < p.low);
    const T = [['today', 'Today'], ['time', 'Turnaround'], ['acc', 'Accounts'], ['rules', 'Rules and privacy'], ...(on('perf') ? [['people', 'People']] : []), ...(on('feedback') ? [['voice', 'Feedback']] : []), ...(on('stock') ? [['stock', `Stock${low.length ? ', ' + low.length + ' low' : ''}`]] : []), ...(on('offers') ? [['offers', 'Offers']] : [])];
    let h = `<h1 style="margin-bottom:18px">${dl(S.day, {weekday: 'long', day: 'numeric', month: 'long'})}</h1>`; const nav = T.map(([t, l]) => tab(S.ot === t, act('ot', t), l)).join('');
    const mx = Math.max(...SK.map(k => perStaff(k).rev), 1), modes = {}; inv.forEach(i => i.pays.forEach(p => modes[p.m] = (modes[p.m] || 0) + p.amt));
    if (S.ot === 'today') h += `<div class="kp"><div><b class="n">${rs(sales)}</b>Sales so far</div><div><b>${inv.length}</b>Bills closed</div><div><b class="n">${rs(extra)}</b>Added in the chair</div><div><b>${open.length}</b>Visits still open</div></div>
      ${dayView(inv, sales)}
      <div class="cols" style="margin-top:36px"><div><div class="sb"><h2>Sales by person</h2>${on('perf') ? `<button class="lnk" ${act('ot', 'people')}>Goals and details</button>` : ''}</div><div class="bars" style="margin-top:8px">${SK.map(k => [k, perStaff(k).rev]).sort((a, b) => b[1] - a[1]).map(([k, r]) => `<div><span>${STAFF[k].n}</span><i style="width:${r / mx * 100}%"></i><span class="n" style="text-align:right">${rs(r)}</span></div>`).join('')}</div></div>
      <div><h2>Latest bills</h2><div class="list">${inv.slice(-6).reverse().map(i => `<div class="sb"><span><b>${esc(i.name)}</b><br><small>${i.no}, ${i.mode}</small></span><b class="n">${rs(i.tot)}</b></div>`).join('')}</div></div></div>`;
    if (S.ot === 'acc') { const x = sales / 1.05, cash = modes.Cash || 0, po = S.pos.filter(p => p.st === 'received');
      h += `<div class="cols"><div><h2>Tax for today</h2><div class="list"><div class="sb"><span>Sales with GST</span><b class="n">${rs2(sales)}</b></div><div class="sb"><span>Taxable value</span><span class="n">${rs2(x)}</span></div><div class="sb"><span>CGST 2.5%</span><span class="n">${rs2(x * .025)}</span></div><div class="sb"><span>SGST 2.5%</span><span class="n">${rs2(x * .025)}</span></div></div></div>
      <div><h2>Closing the day</h2><div class="list">${Object.entries(modes).map(([m, a]) => `<div class="sb"><span>${m}</span><span class="n">${rs(a)}</span></div>`).join('')}${S.tops.length ? `<div class="sb"><span>Wallet top-ups (advance)</span><span class="n">${rs(sum(S.tops, t => t.amt))}</span></div>` : ''}${po.length ? `<div class="sb"><span>Stock bought</span><span class="n">−${rs(sum(po, p => p.cost))}</span></div>` : ''}<div class="sb"><b>Cash that should be in the drawer</b><b class="n">${rs(cash)}</b></div></div>${S.closedDay ? '<span class="tag ok">Day closed</span>' : `<button class="btn a" ${act('closeday')}>Close the day</button>`}</div></div>
      <div class="sb" style="margin-top:26px"><h2>Sales register</h2><button class="lnk" ${act('copycsv')}>${S.copied ? 'Copied' : 'Copy for the accountant'}</button></div><div class="scroll"><table><thead><tr><th>Invoice</th><th>Customer</th><th>Paid by</th><th class="r">GST</th><th class="r">Total</th></tr></thead><tbody>${inv.slice().reverse().map(i => `<tr><td>${i.order ? i.no : `<button class="lnk" style="padding:0;min-height:0" ${act('deskinv', i.id)}>${i.no}</button>`}</td><td>${esc(i.name)}</td><td>${i.mode}</td><td class="r n">${rs2(i.tot - i.tot / 1.05)}</td><td class="r n">${rs(i.tot)}</td></tr>`).join('')}</tbody></table></div>`; }
    if (S.ot === 'rules') h += `<div class="cols"><div><h2>Who gets a client with no preference</h2><div class="list">${Object.entries(RULES).map(([k, r]) => `<button class="row" ${act('rule', k)}>${tick(S.rule === k)}<span><b>${r[0]}</b><br><small>${r[1]}</small></span></button>`).join('')}</div><p class="s">Founders are only booked by name.</p></div>
      <div><h2>What stylists can see</h2><div class="list">${[['phone', 'Client phone numbers'], ['spend', 'What a client has spent']].map(([k, l]) => `<div class="row"><span class="g1">${l}</span><button class="sw" role="switch" aria-checked="${S.priv[k]}" aria-label="${l}" ${act('priv', k)}></button></div>`).join('')}</div></div></div>
      <h2 style="margin-top:26px">Who sees what</h2><div class="scroll"><table><thead><tr><th></th><th>Stylist</th><th>Front desk</th><th>Owner</th></tr></thead><tbody>${[['History and care notes', 'Yes', 'Yes', 'Yes'], ['Phone number', S.priv.phone ? 'Yes' : 'No', 'Yes', 'Yes'], ['Client spend', S.priv.spend ? 'Yes' : 'No', 'Bill only', 'Yes'], ['Own revenue and incentive', on('perf') ? 'Own only' : 'No', 'No', 'Everyone'], ['Leaderboard', on('perf') ? 'Places only' : 'No', 'No', 'Everyone'], ['Waiting and turnaround', 'No', 'Yes', 'Yes'], ['Sales and accounts', 'No', 'No', 'Yes']].map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<td><b>${c}</b></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    if (S.ot === 'time') h += `<h2>A visit, stop by stop</h2><p class="s">Average times today. Tap a stop to see its times through the day.</p>${stopMap()}<h2 style="margin-top:32px">Running late now</h2><div class="list">${lateList(floor())}</div>`;
    if (S.ot === 'people') h += `<h2>Goals for ${mon()}</h2><div class="goals">${SK.map(k => { const r = MONTH[k] + perStaff(k).rev, l = GOAL[k] - r; return `<div class="row">${av(k, 'sm')}<div class="g1"><div class="sb"><b>${STAFF[k].n}</b><b class="n">${Math.floor(r / GOAL[k] * 100)}%</b></div>${goalBar(k, r)}<div class="sb"><small class="n">${rs(r)} of ${rs(GOAL[k])}</small>${l > 0 ? `<small class="n">${rs(l)} to go</small>` : flag('good', 'Goal reached')}</div></div></div>`; }).join('')}</div><h2 style="margin-top:32px">Today</h2><div class="scroll"><table><thead><tr><th>Person</th><th>In at</th><th class="r">Clients today</th><th class="r">Revenue today</th><th class="r">Added in chair</th><th class="r">Incentive today</th><th class="r">This month</th>${on('feedback') ? '<th class="r">Rating</th>' : ''}</tr></thead><tbody>${SK.map(k => { const p = perStaff(k); return `<tr><td><span class="row">${av(k, 'sm')}<b>${STAFF[k].n}</b></span></td><td class="n">${STAFF[k].inn}</td><td class="r">${p.n}</td><td class="r n">${rs(p.rev)}</td><td class="r n">${rs(p.ex)}</td><td class="r n">${rs(p.inc)}</td><td class="r n">${rs(MONTH[k] + p.rev)}</td>${on('feedback') ? `<td class="r n">${rating(k)}</td>` : ''}</tr>`; }).join('')}</tbody></table></div><p class="s" style="margin-top:12px">Sample rates: 5% of services, 10% of anything added in the chair or sold.</p>`;
    if (S.ot === 'voice') h += `<div class="trio">${score('Stylists', crew())}${on('valet') ? score('Valet', care('p')) : ''}${on('cafe') ? score('Café', care('c')) : ''}</div><div class="cols" style="margin-top:28px"><div><h2>By stylist</h2><div class="bars" style="margin-top:8px">${SK.map(k => `<div><span>${STAFF[k].n}</span><i style="width:${rating(k) / 5 * 100}%"></i><span class="n" style="text-align:right">${rating(k)}</span></div>`).join('')}</div></div><div><h2>New today</h2><div class="list">${S.fb.length ? S.fb.slice().reverse().map(f => `<div><b>${esc(f.n)}</b><p>${STAFF[f.sty].n} ${f.s} of 5, service ${f.v} of 5${f.cafe ? `, café ${f.c} of 5` : ''}${f.p ? `, valet ${f.p} of 5` : ''}</p>${f.note ? `<p>${esc(f.note)}</p>` : ''}${f.s < 4 || f.v < 4 || (f.cafe && f.c < 4) || (f.p && f.p < 4) ? '<span class="tag warn">Call this client</span>' : ''}</div>`).join('') : '<p>Nothing yet. Clients are asked when their bill closes.</p>'}</div></div></div>`;
    if (S.ot === 'stock') h += `<div class="scroll"><table><thead><tr><th>Product</th><th>Vendor</th><th class="r">In stock</th><th class="r">Reorder below</th><th class="r"></th></tr></thead><tbody>${PRODUCTS.map(p => { const o = S.pos.some(x => x.id === p.id && x.st === 'sent'); return `<tr><td><span class="row"><span class="pt">${shot(p)}</span><b>${p.n}</b></span></td><td>${VENDORS[p.v]}</td><td class="r">${S.stock[p.id] < p.low ? `<span class="tag warn">${S.stock[p.id]}</span>` : S.stock[p.id]}</td><td class="r">${p.low}</td><td class="r">${o ? 'Ordered' : `<button class="lnk" style="padding:0;min-height:0" ${act('po', p.id)}>Order 12</button>`}</td></tr>`; }).join('')}</tbody></table></div>
      <h2 style="margin-top:26px">Purchase orders</h2><div class="list">${S.pos.length ? S.pos.map((o, i) => `<div class="sb"><span><b>${o.no}</b>, ${VENDORS[o.v]}<br><small>${o.n} × ${o.q}, ${rs(o.cost)}</small></span>${o.st === 'sent' ? `<button class="btn o a" ${act('recv', i)}>Mark received</button>` : '<span class="tag ok">Received, stock updated</span>'}</div>`).join('') : '<p>No open orders.</p>'}</div>`;
    if (S.ot === 'offers') h += `<div class="cols"><div class="st"><h2>Send an offer</h2><label class="fld">Name<input id="ct" value="${esc(S.camp.t)}" autocomplete="off"></label><label class="fld">Amount off the next visit, in rupees<input id="cd" type="number" min="0" max="2000" value="${esc(S.camp.d)}"></label><button class="btn a" ${act('campaign')}>Send on WhatsApp</button>${S.offer ? `<p><span class="tag ok">Sent</span> ${esc(S.offer.t)}, ${S.offer.used ? 'used by ' + esc(first(S.name)) : 'not used yet'}</p>` : ''}</div>
      <div><h2>Always on</h2><div class="list"><div class="row"><span class="g1"><b>Free service every 4th visit</b><br><small>Coco Nourisher head massage, valid 30 days${S.reward ? `. ${esc(first(S.name))} has ${S.reward.used ? 'used' : 'earned'} one` : ''}</small></span><span class="tag ok">On</span></div><div class="row"><span class="g1"><b>20% deposit on bookings of ₹5,000 or more</b><br><small>Replaces “pay at the studio”</small></span><button class="sw" role="switch" aria-checked="${S.dep}" aria-label="Deposit" ${act('deps')}></button></div></div></div></div>`;
    return {nav, who: 'Owner', html: h + '<p class="s" style="margin-top:22px">Sample figures for the demo.</p>'};
  },
  features() {
    return {who: 'Features', html: `<div class="sub"><h1 class="g1" style="min-width:240px">Start with the base, add the rest when you’re ready</h1><button class="chip" ${act('preset', 'base')}>Base only</button><button class="chip" ${act('preset', 'all')}>Everything</button></div><div class="cols"><div><h2>In the base</h2><div class="list">${FEATURES.filter(f => f[0] === 'base').map(f => `<div class="row">${tick(1)}<span><b>${f[1]}</b><br><small>${f[2]}</small></span></div>`).join('')}</div></div>
    <div><h2>Add when you’re ready</h2><div class="list">${FEATURES.filter(f => f[0] !== 'base').map(f => `<div class="row"><span class="g1"><b>${f[1]}</b><br><small>${f[2]}</small></span><button class="sw" role="switch" aria-checked="${on(f[0])}" aria-label="${f[1]}" ${act('feat', f[0])}></button></div>`).join('')}</div></div></div>`};
  }
};
/* Owner's day: where the money came from, what was done, when, and for whom */
function dayView(inv, sales) {
  const part = f => sum(inv.filter(i => i.v), i => sum(okItems(i.v).filter(f), x => x.p)), cafe = part(i => i.k === 'cafe'), prod = part(i => i.k === 'product') + sum(inv.filter(i => i.order), i => i.tot);
  const split = [['Services', sales - cafe - prod], ...(on('shop') ? [['Products', prod]] : []), ...(on('cafe') ? [['Café', cafe]] : [])];
  const jobs = all(S.day).filter(v => v.status !== 'cancelled').flatMap(v => okItems(v).filter(i => i.k === 'svc').map(i => ({v, i, t: v.log?.started ?? v.start, did: ['inservice', 'done', 'closed'].includes(v.status)}))), did = jobs.filter(j => j.did);
  const cnt = {}; did.forEach(j => { const c = cnt[j.i.id] ||= {n: SVC[j.i.id].n, g: j.i.id[0], q: 0, p: 0}; c.q++; c.p += j.i.p; });
  const sv = Object.values(cnt).sort((a, b) => b.q - a.q || b.p - a.p), show = S.svall ? sv : sv.slice(0, 6), dup = c => sv.some(x => x !== c && x.n === c.n) ? (c.g === 'm' ? ', men' : ', women') : '';
  const hrs = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map(h => { const a = jobs.filter(j => Math.floor(j.t / 60) === h); return {h, a, d: a.filter(j => j.did).length, w: a.filter(j => !j.did).length}; }), top = Math.max(1, ...hrs.map(x => x.d + x.w)), pk = hrs.find(x => x.h === S.hr), hl = h => tm(h * 60).replace(':00', '');
  const keys = all(S.day).filter(v => (v.why || v.me) && v.status !== 'cancelled').sort((a, b) => a.start - b.start);
  return `<div class="cols" style="margin-top:32px"><section><h2>Where it came from</h2><div class="bars" style="margin-top:8px">${split.map(([l, p]) => `<div><span>${l}</span><i style="width:${sales ? p / sales * 100 : 0}%"></i><span class="n" style="text-align:right">${rs(p)}</span></div>`).join('')}</div></section>
    <section><h2>Key customers today</h2><div class="list">${keys.length ? keys.map(v => `<div class="sb"><span><b>${esc(v.name)}</b><br>${v.me ? `Regular, ${ord(PAST.length + S.old.length + 1)} visit` : v.why}<br><small>${esc(okItems(v).filter(i => i.k === 'svc').map(i => i.name).join(', '))} with ${segs(v).map(x => STAFF[x.sty].n).join(' and ')}, ${tm(v.start)}</small></span>${v.status === 'closed' ? '<span class="tag">Came today</span>' : v.status === 'booked' ? '<span class="tag">Still to come</span>' : '<span class="tag ok">Here now</span>'}</div>`).join('') : '<p>None booked today.</p>'}</div></section></div>
    <h2 style="margin-top:36px">When services happened</h2><p class="s">${did.length} started so far, ${jobs.length - did.length} still to come. Tap an hour to see them.</p>
    <div class="hours">${hrs.map(x => `<button class="${S.hr === x.h ? 'on' : ''}" aria-pressed="${S.hr === x.h}" aria-label="${hl(x.h)}: ${x.d} started, ${x.w} still to come" ${act('hr', x.h)}><b class="n">${x.d + x.w || ''}</b><span class="cl0"><i class="w" style="height:${x.w / top * 100}%"></i><i style="height:${x.d / top * 100}%"></i></span><small>${x.h > 12 ? x.h - 12 : x.h}<span> ${x.h > 11 ? 'PM' : 'AM'}</span></small></button>`).join('')}</div><div class="leg"><span><i></i>Started</span><span><i class="w"></i>Still to come</span></div>
    ${pk ? `<div class="card" style="margin-top:14px"><h3>${hl(pk.h)} to ${hl(pk.h + 1)}</h3>${pk.a.length ? pk.a.sort((a, b) => a.t - b.t).map(j => `<div class="li"><span>${esc(j.i.name)}<br><small>${esc(j.v.name)} with ${STAFF[j.i.sty].n}</small></span><span class="n">${tm(j.t)}</span></div>`).join('') : '<p class="s">Nothing started in this hour.</p>'}</div>` : ''}
    <div class="sb" style="margin-top:36px"><h2>Services so far</h2>${sv.length > 6 ? `<button class="lnk" ${act('svall')}>${S.svall ? 'Show fewer' : `Show all ${sv.length}`}</button>` : ''}</div><div class="svn">${show.map(c => `<div class="row"><b class="q n">${c.q}</b><span class="g1">${c.n}${dup(c)}</span><span class="n">${rs(c.p)}</span></div>`).join('') || '<p>None yet.</p>'}</div>`;
}
function deskCard(v) {
  const d = due(v), t = v.status;
  return `<button class="lnk back" ${act('unsel')}>Back to the day</button><div class="sb"><h2>${esc(v.name)}</h2><span class="tag ${t === 'closed' ? '' : t === 'done' ? 'warn' : 'ok'}">${ST[t]}</span></div><p class="s n">${esc(v.phone)}<br>${tm(v.start)} to ${tm(endOf(v))}${v.auto?.length ? `<br>${v.auto.map(k => STAFF[k].n).join(' and ')} assigned: ${RULES[S.rule][0].toLowerCase()}` : ''}</p><div>${lines(v)}${v.items.filter(i => i.st === 'ask').map(i => `<div class="li"><span>${esc(i.name)}<br><small>Waiting for the client</small></span><span class="n">${rs(i.p)}</span></div>`).join('')}<div class="tot"><span>Total</span><span class="n">${rs(total(v))}</span></div><div class="li"><span>Paid</span><span class="n">${rs(paid(v))}</span></div>${d > 0 ? `<div class="li"><b>To collect</b><b class="n">${rs(d)}</b></div>` : ''}</div>
  ${t === 'booked' ? `<button class="btn" ${act('checkin', v.id)}>${v.day > S.day ? 'Skip to this day and check in' : 'Check in'}</button><button class="btn o" ${act('cancel', v.id)}>Cancel booking</button>` : ''}
  ${t === 'arrived' ? `<button class="btn o" ${act('start', v.id)}>Mark as started</button>` : ''}
  ${t === 'inservice' ? `${v.sample ? '' : `<button class="btn o" ${act('adds', v.id)}>Add to this visit</button>`}<button class="btn o" ${v.items.some(i => i.st === 'ask') ? 'disabled' : ''} ${act('finish', v.id)}>Mark as finished</button>` : ''}
  ${t === 'done' ? `${d > 0 ? `<div class="row" style="gap:6px">${['UPI', 'Card', 'Cash'].map(m => `<button class="chip ${S.pm === m ? 'on' : ''}" ${act('pm', m)}>${m}</button>`).join('')}</div>` : ''}<button class="btn" ${act('bill', v.id)}>${d > 0 ? `Take ${rs(d)} and send invoice` : 'Close and send invoice'}</button>` : ''}
  ${t === 'closed' ? `<button class="btn o" ${act('deskinv', v.id)}>See invoice</button>` : ''}
  ${v.valet ? `<div class="sb"><span>Valet, ${esc(S.car)}</span><span class="tag">${{asked: 'Expected', parked: 'Bay 3', called: 'Being brought', ready: 'At the door'}[v.valet]}</span></div>` : ''}${(v.cafe || []).map((o, i) => o.how === 'togo' ? `<div class="note"><b>Café, to go</b><p>${o.its.map(x => `${x.n} × ${x.q}`).join(', ')}</p>${o.gave ? '<span class="tag ok">Handed over</span>' : o.st === 'served' ? `<button class="btn o" style="margin-top:10px" ${act('cafegive', i)}>Hand over the bag</button>` : '<p class="s">Being packed</p>'}</div>` : '').join('')}${timeline(v)}`;
}
function staffSheet() {
  const s = S.ss; if (!s) return ''; let x = '';
  const top = t => `<div class="sb"><h2>${t}</h2><button class="lnk" ${act('noSheet')}>Close</button></div>`;
  if (s.t === 'inv') x = top('Invoice') + invHtml(find(s.v));
  if (s.t === 'add') {
    const v = find(s.v), g = v.g, has = id => v.items.some(i => i.id === id && i.st !== 'no'), sg = segs(v).slice(-1)[0], nx = busy(sg.sty, v.day, v.id).filter(b => b.start >= sg.end).sort((a, b) => a.start - b.start)[0];
    const room = (nx ? nx.start : 1200) - sg.end;
    const sug = (g === 'm' ? ['m:beard-trim', RW, 'm:hair-spa', 'm:cleanup', 'm:shampoo-condition-blow-dry'] : ['w:signature-spa', 'w:coco-nurture-head-massage', 'w:threading-eyebrows', 'w:cleanup', 'w:manicure-aroma']).filter(id => !has(id));
    const q = S.addq.toLowerCase(), ids = s.tab === 'sug' ? sug : Object.keys(SVC).filter(id => SVC[id].g === g && !has(id) && SVC[id].n.toLowerCase().includes(q)).slice(0, 40);
    x = `${top('Add to this visit')}<p class="s">${v.me ? `${esc(first(v.name))} gets it straight away and says yes or no.` : 'Ask the client, then add it.'}</p><div class="row wrap" style="margin:10px 0;gap:6px">${[['sug', 'Suggested'], ['all', 'All services'], ...(on('shop') ? [['prod', 'Products']] : [])].map(([k, l]) => `<button class="chip ${s.tab === k ? 'on' : ''}" ${act('atab', k)}>${l}</button>`).join('')}</div>${s.tab === 'all' ? `<label class="fld"><input id="aq" aria-label="Search services" placeholder="Search services" value="${esc(S.addq)}" autocomplete="off"></label>` : ''}
    <div class="list">${s.tab === 'prod' ? PRODUCTS.filter(p => S.stock[p.id] > 0).map(p => `<button class="row" ${act('askp', p.id)}><span class="pt">${shot(p)}</span><span class="g1"><b style="font-weight:500">${p.n}</b><br><small>${S.stock[p.id]} in stock</small></span><span class="n">${rs(p.p)}</span></button>`).join('') : ids.map(id => `<button class="sb" ${act('ask', id)}><span><b style="font-weight:500">${SVC[id].n}</b><br><small>${SVC[id].m} min, ${SVC[id].m <= room ? 'fits before the next client' : `runs ${SVC[id].m - room} min into the next client`}</small></span><span class="n">${prange(SVC[id])}</span></button>`).join('')}</div>`;
  }
  if (s.t === 'walk') {
    const f = S.wf, w = walkSlot();
    x = `${top('Add a customer')}<div class="st" style="margin-top:8px"><label class="fld">Name<input id="wn" value="${esc(f.n)}" autocomplete="off"></label><label class="fld">Mobile number<input id="wp" value="${esc(f.p)}" inputmode="tel" autocomplete="off"></label><div class="two">${[['m', 'Men'], ['w', 'Women']].map(([k, l]) => `<button class="chip ${f.g === k ? 'on' : ''}" style="text-align:center" ${act('wg', k)}>${l}</button>`).join('')}</div>
    <label class="fld">Service<select id="ws">${CATS[f.g].map(c => `<optgroup label="${c.label}">${c.ids.map(id => `<option value="${id}" ${id === f.s ? 'selected' : ''}>${SVC[id].n}, ${prange(SVC[id])}</option>`).join('')}</optgroup>`).join('')}</select></label><label class="fld">With<select id="wy"><option value="any">Anyone free</option>${able(grp(f.s), [SVC[f.s].cat]).map(k => `<option value="${k}" ${k === f.y ? 'selected' : ''}>${STAFF[k].n}</option>`).join('')}</select></label>
    <p>${w ? `First free time: <b>${dn(w.day)}, ${tm(w.a)} with ${STAFF[w.k].n}</b>` : 'Nothing free that day. Try another day.'}</p><button class="btn" ${w ? '' : 'disabled'} ${act('savewalk')}>Save and book</button></div>`;
  }
  return `<div class="veil"><div class="sheet">${x}</div></div>`;
}

/* ---------- draw ---------- */
const ROLES = [['customer', 'Customer'], ['stylist', 'Stylist'], ['desk', 'Front desk'], ['valet', 'Valet'], ['cafe', 'Café'], ['owner', 'Owner'], ['features', 'Features']];
const vis = e => e.offsetParent !== null;
let last = '', lastSheet = '', lastBan = null, tapped = null;
function render() {
  const f = document.activeElement, fid = f && f.id, fa = f && f.dataset && f.dataset.a, sel = fid && f.selectionStart, app = $('#app');
  const h = hint(), r = S.role, cu = r === 'customer', key = cu ? 'c' + S.c : r + S.dt + S.ot + S.st + (r === 'desk' ? S.dd : ''), same = key === last; last = key;
  $('#stages').innerHTML = STAGES.map((s, i) => `<li><button class="${i === h.s ? 'on' : i < h.s ? 'past' : ''}" ${act('jump', i)}>${s}</button></li>`).join('');
  $('#next').innerHTML = `<b>${h.x()}</b>${h.do ? `<button class="pill" ${act('goHint')}>Show me</button><button class="pill f" ${act('doHint')}>Do it</button>` : `<button class="pill" ${act('role', 'owner')}>Owner</button><button class="pill f" ${act('role', 'features')}>Features</button>`}`;
  const wait = {customer: asking(), valet: ['asked', 'called'].includes(V().valet), cafe: (V().cafe || []).some(o => o.st !== 'served'), desk: V().status === 'done' || S.calls.some(c => c.st === 'new') || S.orders.some(o => o.st === 'new'), stylist: V().status === 'arrived'};
  $('#tabs').innerHTML = ROLES.filter(([k]) => !['valet', 'cafe'].includes(k) || on(k)).map(([k, l]) => `<button class="${k === r ? 'on' : ''}" ${act('role', k)}>${l}${wait[k] && k !== r ? '<i></i>' : ''}</button>`).join('');
  const keep = ['cats', 'days', 'nav', 'bs'].map(i => { const e = document.getElementById(i); return [i, e && e.scrollLeft, e && e.scrollTop]; }), y = same ? $('#app .body')?.scrollTop : 0, sy = $('#app .sheet')?.scrollTop;
  const sk = cu ? S.sheet && 'c' + S.sheet.t : S.ss && 's' + S.ss.t;
  app.className = 'pane' + (cu ? '' : ' staff') + (sk && sk !== lastSheet ? ' enter' : '') + (S.ban && S.ban !== lastBan ? ' newban' : ''); lastSheet = sk; lastBan = S.ban;
  if (cu) app.innerHTML = custPage();
  else { const s = R[r](); app.innerHTML = `<header class="sh"><img src="${LOGO.black}" alt="Javed &amp; Rizwan">${s.nav ? `<nav class="nav" id="nav">${s.nav}</nav>` : '<span class="g1"></span>'}<span class="n clk">${tm(S.t)}</span><span class="me">${s.who}</span></header><div class="body"><div class="in">${s.html}</div></div>${staffSheet()}`; }
  $('#app .body').scrollTop = y || 0; if (sy && $('#app .sheet')) $('#app .sheet').scrollTop = sy;
  for (const [i, x, t] of keep) { const e = document.getElementById(i); if (e && x != null && (same || i === 'cats' || i === 'nav')) { e.scrollLeft = x; e.scrollTop = t; } else if (e && i === 'bs') { e.scrollTop = Math.max(0, (S.t - 690) * 1.3); const m = e.querySelector('.ap.me'); if (m && innerWidth < 701) e.scrollLeft = m.parentNode.offsetLeft - 60; } }
  for (const q of ['#tabs', '#stages', '#nav', '#cats']) { const b = $(q), e = b && b.querySelector('.on'); if (e && b.scrollWidth > b.clientWidth) { const p = e.getBoundingClientRect(), z = b.getBoundingClientRect(); if (p.left < z.left || p.right > z.right) b.scrollLeft += p.left - z.left - 50; } }
  $('#toast').className = S.toast && S.toast.role !== r ? 'show' : ''; if (S.toast) $('#toast').innerHTML = `<span style="flex:1">${esc(S.toast.t)}</span><button ${act('toastgo')}>Open</button>`;
  const id = S.visit?.id; for (const k of h.hot) { const e = [...document.querySelectorAll('#app [data-a]')].find(x => x.dataset.a.startsWith(k.replace('ID', id)) && !x.disabled && !x.closest('.nav') && vis(x)); if (e) { e.classList.add('hot'); break; } }
  let n = fid && document.getElementById(fid); if (!n && fa) n = [...document.querySelectorAll('[data-a]')].find(x => x.dataset.a === fa && vis(x));
  if (n && n !== document.activeElement) { n.focus({preventScroll: true}); if (sel != null && n.setSelectionRange && n.type !== 'number') try { n.setSelectionRange(sel, sel); } catch {} }
  if (tapped && !matchMedia('(prefers-reduced-motion:reduce)').matches) { const w = [...document.querySelectorAll('.sw')].find(x => x.dataset.a === tapped); if (w) { const o = w.getAttribute('aria-checked') === 'true'; w.animate([{transform: `translateX(${o ? -20 : 20}px)`}, {transform: 'none'}], {duration: 200, easing: 'cubic-bezier(.23,1,.32,1)', pseudoElement: '::after'}); } } tapped = null;
  try { sessionStorage.setItem('jr-mono4', JSON.stringify(S)); } catch {}
}
let tt; const go = () => { render(); clearTimeout(tt); if (S.toast || S.ban) tt = setTimeout(() => { S.toast = S.ban = null; $('#toast').className = ''; $('.ban')?.remove(); }, 4500); };
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) { if (e.target.classList.contains('veil')) { A.noSheet(); go(); } return; } tapped = b.dataset.a; const [n, ...a] = b.dataset.a.split('|'); A[n](...a); go(); });
const BIND = {nm: v => S.name = v.trim() || 'Arjun Nair', ph: v => S.phone = v, car: v => S.car = v, fbn: v => S.note = v, ct: v => S.camp.t = v, cd: v => S.camp.d = v, wn: v => S.wf.n = v, wp: v => S.wf.p = v, bd: v => S.bf.d = v, bo: v => S.bf.o = v, bw: v => S.bf.w = v};
document.addEventListener('input', e => { const {id, value} = e.target; if (BIND[id]) BIND[id](value); if (id === 'aq') { S.addq = value; render(); } });
document.addEventListener('change', e => { const {id, value} = e.target; if (id === 'stysel') S.sty = value; else if (id === 'ws') { S.wf.s = value; S.wf.y = 'any'; } else if (id === 'wy') S.wf.y = value; else return; render(); });
document.addEventListener('submit', e => { e.preventDefault(); const q = $('#cq').value.trim(); if (q) { reply(q); go(); const b = $('#app .body'); b.scrollTop = b.scrollHeight; $('#cq').focus(); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && (S.sheet || S.ss)) { A.noSheet(); go(); } });
addEventListener('resize', () => { if (document.activeElement?.tagName !== 'INPUT') render(); });
const boot = d => { if (d && d.feat && C[d.c]) S = d; render(); };
window.claude?.hot?.snapshot?.(() => S);
let saved; try { saved = JSON.parse(sessionStorage.getItem('jr-mono4')); } catch {}
if (window.claude?.hot?.ready) window.claude.hot.ready(d => boot(d && d.feat ? d : saved)); else boot(saved);

}
