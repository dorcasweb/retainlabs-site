// Our Work: working filters + six concept website cards (fictional brands, clearly labelled).
const CONCEPTS = [
  { k: 'zuri', brand: 'Zuri Atelier', url: 'zuriatelier.example', type: 'Fashion boutique', title: 'Boutique store with WhatsApp ordering', desc: 'Collection pages, size picker and a one-tap "Order on WhatsApp" button on every product.', scope: 'Ecommerce · WhatsApp ordering', a: '#F7E7DA', b: '#E9B98F', ink: '#3B2416', head: 'New season,<br>made for you.', btn: 'Shop the collection', cta: 'Order on WhatsApp', tiles: ['#E9B98F', '#D98E5F', '#C9A07F'] },
  { k: 'bright', brand: 'BrightSmile Studio', url: 'brightsmile.example', type: 'Dental clinic', title: 'Clinic site with appointment booking', desc: 'Treatments, dentist profiles, opening hours and a simple booking form with reminders.', scope: 'Services · Appointment booking', a: '#E3F4FB', b: '#9BD3EC', ink: '#0F3A4F', head: 'Healthy smiles,<br>gentle care.', btn: 'Book an appointment', cta: 'Book now', tiles: ['#9BD3EC', '#C6E7F5', '#7FC3E0'] },
  { k: 'glow', brand: 'Glow Ritual', url: 'glowritual.example', type: 'Skincare brand', title: 'Product catalogue and checkout', desc: 'Clean product pages, bundles, reviews and a short checkout built for mobile shoppers.', scope: 'Product catalogue · Checkout', a: '#F3EAF6', b: '#D9B8E6', ink: '#3A2447', head: 'Skin that feels<br>like yours.', btn: 'Shop bestsellers', cta: 'Cart (2)', tiles: ['#D9B8E6', '#EBD6F2', '#C79BD8'] },
  { k: 'ember', brand: 'Ember & Spice', url: 'emberandspice.example', type: 'Restaurant', title: 'Menu and table reservations', desc: 'A mouth-watering menu, opening hours, location map and a table reservation request form.', scope: 'Menu · Reservations', a: '#2B1710', b: '#8A3B16', ink: '#FFF2E6', head: 'Fire-grilled.<br>Slow-cooked.', btn: 'Reserve a table', cta: 'View menu', tiles: ['#8A3B16', '#B5531F', '#6B2D10'], dark: true },
  { k: 'haven', brand: 'Haven Estates', url: 'havenestates.example', type: 'Real estate company', title: 'Property listings and enquiries', desc: 'Filterable listings, a gallery for each property and an enquiry form that reaches the right agent.', scope: 'Listings · Enquiries', a: '#E6F1E8', b: '#9CC9A6', ink: '#12301B', head: 'Find a home<br>you will love.', btn: 'Browse properties', cta: 'Enquire', tiles: ['#9CC9A6', '#C5E0CB', '#7FB68D'] },
  { k: 'crest', brand: 'Crestview Academy', url: 'crestviewacademy.example', type: 'Private school', title: 'Admissions and parent enquiries', desc: 'Admissions steps, fees overview, school life and a parent enquiry form with a visit booking option.', scope: 'Admissions · Parent enquiries', a: '#E7ECFA', b: '#9DB2EE', ink: '#16255A', head: 'Where every child<br>can thrive.', btn: 'Start admission', cta: 'Visit us', tiles: ['#9DB2EE', '#C7D3F6', '#7F98E6'] },
];

const preview = c => `<div class="bfw" style="background:${c.a}"><div class="bf"><div class="bf-bar"><i></i><i></i><i></i><span>${c.url}</span></div><div class="bf-pg" style="background:${c.dark ? c.a : '#fff'};color:${c.dark ? c.ink : '#1a1a1a'}"><div class="bf-nav"><b style="color:${c.dark ? c.ink : c.ink}">${c.brand}</b><em></em><em></em><em></em><span style="background:${c.b};color:${c.dark ? '#fff' : c.ink}">${c.cta}</span></div><div class="bf-hero" style="background:linear-gradient(135deg,${c.a},${c.b});color:${c.ink}"><div class="bf-h">${c.head}</div><div class="bf-btn" style="background:${c.dark ? '#FFF2E6' : c.ink};color:${c.dark ? '#2B1710' : '#fff'}">${c.btn}</div></div><div class="bf-row">${c.tiles.map(t => `<u style="background:${t}"></u>`).join('')}</div></div></div></div>`;

const card = c => `<div class="lift wk" data-cat="web" style="background:#fff;border:1px solid #E3E9DC;border-radius:28px;padding:20px;box-sizing:border-box;display:flex;flex-direction:column;gap:12px">${preview(c)}<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px"><span class="concept-tag">Concept project</span><span style="font-size:13px;font-weight:600;color:#2D7A12">${c.type}</span></div><div style="font-weight:700;font-size:20px">${c.title}</div><div style="font-size:13px;color:#4B574A;line-height:1.5">${c.desc}</div><div style="margin-top:auto;border-top:1px solid #E3E9DC;padding-top:14px"><div style="font-size:12px;font-weight:600;color:#4B574A">Scope</div><div style="font-size:16px;font-weight:700">${c.scope}</div></div></div>`;

export const websiteCardsHome = names => CONCEPTS.filter(c => names.includes(c.k)).map(c => card(c).replace(' wk" data-cat="web"', '"')).join('');

const CATS = { 'All': 'all', 'Case studies': 'case', 'Email design': 'email', 'Websites': 'web', 'WhatsApp follow-up': 'wa' };

export function ourWorkV10($) {
  const secs = $('#pg>section');
  const filterSec = secs.filter((_, e) => /^AllCasestudies/.test($(e).text().replace(/\s+/g, ''))).first();
  const gridSec = filterSec.next('section');
  if (!filterSec.length || !gridSec.length) return;

  // filter chips become real buttons
  filterSec.find('span').each((_, s) => {
    const label = $(s).text().trim();
    const k = CATS[label];
    if (!k) return;
    const on = k === 'all';
    $(s).replaceWith(`<button type="button" data-wf="${k}" aria-pressed="${on}" style="${($(s).attr('style') || '')};cursor:pointer;font-family:inherit">${label}</button>`);
  });

  // tag the existing cards
  const grid = gridSec.children('div').first();
  grid.children('div').each((_, c) => {
    const first = $(c).find('div').filter((_, d) => $(d).children().length === 0 && $(d).text().trim()).first().text();
    const lab = $(c).text();
    const cat = /OG Math|Bag brand/.test(lab) ? 'case' : 'email';
    $(c).addClass('wk').attr('data-cat', cat);
  });

  // concept website cards
  grid.append(CONCEPTS.map(card).join(''));
  grid.after(`<div id="wk-empty" hidden style="margin-top:18px;padding:28px;border:1px dashed #C9D6C3;border-radius:24px;text-align:center;color:#4B574A;font-size:15.5px">Nothing in this category yet. Tell us what you need and we will show you relevant examples.</div><p class="concept-note">Website cards marked <b>Concept project</b> use fictional brands to show the type of site we build. They are not client work.</p>`);
}
