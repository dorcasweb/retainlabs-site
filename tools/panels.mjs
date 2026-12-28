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

let changed = 0;
for (const f of walk(dir)) {
  const html = fs.readFileSync(f, 'utf8');
  const $ = cheerio.load(html);
  const wrap = $('body').children('div').filter((_, d) => /overflow-x:\s*clip/.test($(d).attr('style') || '')).first();
  if (!wrap.length || wrap.hasClass('pg')) continue;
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
    holder.append(glass({ n: 2, css: 'right:-18px;top:64px' }, iFolder, '200+', 'Projects completed'));
    holder.append(glass({ n: 3, css: 'right:-6px;bottom:84px' }, iMail, '61%', 'Email open rate, up from 38%'));
  }

  fs.writeFileSync(f, $.html());
  changed++;
}
console.log('panels applied to', changed, 'fragments');
