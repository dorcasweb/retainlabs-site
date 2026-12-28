// v7 look: floating rounded panels, glass header, chips with dots, glass stat cards in the hero.
// Runs after `astro build` (see package.json) over dist/**/*.html, so hand-built and generated pages all get the same look. Idempotent.
import fs from 'node:fs';
import * as cheerio from 'cheerio';
const dir = 'dist/';
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(d + e.name + '/') : e.name.endsWith('.html') ? [d + e.name] : []);
const txt = ($, e) => $(e).text().replace(/\s+/g, ' ').trim();
const addClass = ($e, c) => $e.addClass(c);

const glass = (pos, icon, big, small) => `<div class="glass fl${pos.n}" style="${pos.css}">
  <span class="gi">${icon}</span>
  <div><div class="gb">${big}</div><div class="gs2">${small}</div></div></div>`;
const iFolder = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#02292E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';
const iMail = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#02292E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 6 8-6"/></svg>';


// ---- Palette (v8): near black #0C100C, lime #A9F43D, deep green #193C12, white. Applied to built html/css/js so the sources stay untouched.
const PALETTE = [
  ['#02292E', '#0C100C'], ['#011C20', '#070B07'], ['#AEDC31', '#A9F43D'], ['#4F7A00', '#2D7A12'],
  ['#EAF5C9', '#E9FBCB'], ['#D7EBA0', '#C9F27A'], ['#D8EAE8', '#DDF0D2'], ['#D3E8E6', '#D3EDC3'], ['#E4F2BF', '#E3F8BC'],
  ['#1B4A4F', '#193C12'], ['#2F4A4E', '#2A3A2A'], ['#4A6063', '#4B574A'], ['#B9C9C6', '#B6C4B3'], ['#C9D6D3', '#CBD6C8'], ['#CBD8D5', '#D3DCCB'],
  ['rgba(2,41,46', 'rgba(12,16,12'], ['rgba(174,220,49', 'rgba(169,244,61'], ['rgba(120,196,192', 'rgba(150,222,120'], ['rgba(130,200,196', 'rgba(150,222,120'],
].map(([a, b]) => [new RegExp(a.replace(/[()#.]/g, m => '\\' + m), 'gi'), b]);
const recolor = str => PALETTE.reduce((t, [re, b]) => t.replace(re, b), str);
const walkAll = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? (e.name === 'img' || e.name === 'brand' ? [] : walkAll(d + e.name + '/')) : [d + e.name]);
for (const f of walkAll('dist/').filter(x => /\.(css|js)$/.test(x))) { const t = fs.readFileSync(f, 'utf8'), u = recolor(t); if (u !== t) fs.writeFileSync(f, u); }

const CTAS = `<div class="ctas" style="display:flex;flex-wrap:wrap;gap:12px;margin-top:12px"><a href="https://wa.me/2347031569653" target="_blank" rel="noopener" class="btn" style="display:inline-flex;align-items:center;gap:12px;background:#0C100C;color:#fff;padding:15px 18px 15px 24px;border-radius:999px;font-weight:700;font-size:16px">Chat on WhatsApp<span style="width:28px;height:28px;border-radius:50%;background:#25D366;display:flex;align-items:center;justify-content:center"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0C100C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a><a href="/contact#quote" class="btn" style="display:inline-flex;align-items:center;gap:12px;background:#fff;color:#0C100C;border:1px solid #0C100C;padding:15px 22px 15px 26px;border-radius:999px;font-weight:700;font-size:16px">Book a free consultation</a></div>`;
let changed = 0;
for (const f of walk(dir)) {
  const html = recolor(fs.readFileSync(f, 'utf8'));
  const $ = cheerio.load(html);
  const wrap = $('body').children('div').filter((_, d) => /overflow-x:\s*clip/.test($(d).attr('style') || '')).first();
  if (!wrap.length) { fs.writeFileSync(f, html); continue; }
  if (wrap.hasClass('pg')) continue;
  wrap.attr('id', 'pg').addClass('pg');

  wrap.children().each((i, el) => {
    const $e = $(el), tag = el.tagName, st = $e.attr('style') || '';
    if (tag === 'a' && /background:#02292E/.test(st) && i === 0) return addClass($e, 'topbar');
    if (tag === 'div' && $e.children('#mainnav').length) return addClass($e, 'hdr');
    if (tag === 'footer') return addClass($e, 'ftr');
    if (tag === 'div' && $e.hasClass('svcband')) return addClass($e, 'band');
    if (tag !== 'section') return;
    const t = txt($, el);
    if ($e.attr('id') === 'top' || ($e.find('h1').length && !wrap.find('section.pnl-hero').length)) return addClass($e, 'pnl-hero');
    if (/background:#02292E/.test(st) && !/max-width/.test(st)) return addClass($e, 'tick');
    if (/^(Powered by tools|Platforms we work with)/.test(t)) return addClass($e, 'pnl-bare');
    // bare: the section only wraps a card that is already a panel, or has no top padding
    const kids = $e.children();
    const only = kids.length === 1 ? $(kids[0]) : null;
    const onlyStyle = only ? (only.attr('style') || '') : '';
    if ((only && /background:/.test(onlyStyle) && /border-radius/.test(onlyStyle))) return addClass($e, 'pnl-bare');
    addClass($e, 'pnl');
  });

  // v8 hooks
  wrap.find('.pnl-hero h1').first().parent().addClass('hero-txt');
  wrap.children('section').each((_, e) => { const t = txt($, e);
    if (/^Two ways to work with us/.test(t)) $(e).addClass('ways');
    if (/^Good work should produce/.test(t)) $(e).addClass('res');
    if ($(e).attr('id') === 'quote' && $(e).hasClass('pnl-bare')) {
      $(e).addClass('quote-lime');
      $(e).find('p').first().after(CTAS);
    } });

  // work fan on the results section
  const res = wrap.children('section.res').first();
  if (res.length) {
    const h2 = res.find('h2').first().clone(), para = res.children('p').first().clone();
    const link = res.find('a[href="/our-work"]').first();
    const href = link.attr('href') || '/our-work';
    const C = [['vr-browse', 'Browse recovery', '-8deg', '34px', 220, 330, 1], ['vr-checkout', 'Checkout flow', '0deg', '-6px', 268, 410, 4], ['vr-welcome', 'Welcome flow', '6deg', '22px', 232, 350, 3], ['vr-review', 'Review request', '10deg', '54px', 196, 300, 2]];
    const cards = C.map(([k, t, r, y, w, h, z]) => `<a class="wkc" href="${href}" style="--r:${r};--y:${y};--w:${w}px;--h:${h}px;--z:${z}" aria-label="${t}"><img src="/img/work/${k}.jpg" alt="${t}" loading="lazy"><i>View</i><b>${t}</b></a>`).join('');
    const head = res.children('div').first();
    para.removeAttr('style'); h2.removeAttr('style');
    head.replaceWith(`<div class="workhead"><div class="wtext"><span class="chip" style="font-size:13px;font-weight:600;border-radius:999px;padding:6px 14px">Our work</span>${$.html(h2)}${$.html(para)}<a href="${href}" class="btn" style="display:inline-flex;align-items:center;gap:12px;background:#0C100C;color:#fff;padding:15px 18px 15px 26px;border-radius:999px;font-weight:700;font-size:16px">See all case studies<span style="width:28px;height:28px;border-radius:50%;background:#A9F43D;display:flex;align-items:center;justify-content:center"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0C100C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a></div><div class="fan">${cards}</div></div>`);
    res.children('p').first().remove();
  }
  if (f === dir + 'contact/index.html') {
    wrap.children('section.pnl-hero').first().after(`<section class="pnl-bare quote-lime talk"><div style="background:#fff;border-radius:36px;padding:48px;display:flex;flex-wrap:wrap;gap:28px 40px;align-items:center;justify-content:space-between;box-sizing:border-box"><div style="flex:1 1 380px;min-width:0"><h2 style="margin:0 0 10px;font-size:40px;line-height:1.05;letter-spacing:-0.03em">Prefer a <em style="font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:1.12em;color:#193C12">chat?</em></h2><p style="margin:0;font-size:17px;line-height:1.6">Message us on WhatsApp or book a free consultation and we will take it from there.</p></div>${CTAS}</div></section>`);
  }

  // eyebrow chips get a lime dot (reference style)
  $('#pg [style*="background:#EAF5C9"]').each((_, e) => {
    const $e = $(e);
    if (/border-radius:999px/.test($e.attr('style') || '') && $e.children().length === 0 && txt($, e).length < 48) $e.addClass('chip');
  });

  // home hero: replace the two mini UI cards with glass proof cards
  if (f === dir + 'index.html') {
    const hero = $('#pg .pnl-hero').first();
    hero.find('.fl2, .fl3, .fl').each((_, e) => {
      const t = txt($, e);
      if (/Follow-up rhythm|Reorder reminder/.test(t)) $(e).remove();
    });
    const holder = hero.find('img[src="/img/shop.jpg"]').parent().parent();
    holder.prepend('<span class="hero-orb"></span><span class="hero-ring"></span>');
    holder.append(glass({ n: 2, css: 'right:-18px;top:64px' }, iFolder, '200+', 'Projects completed'));
    holder.append(glass({ n: 3, css: 'right:-6px;bottom:84px' }, iMail, '61%', 'Email open rate, up from 38%'));
  }

  fs.writeFileSync(f, $.html());
  changed++;
}
console.log('panels applied to', changed, 'fragments');
