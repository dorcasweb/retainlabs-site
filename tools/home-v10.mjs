import { websiteCardsHome } from './ourwork-v10.mjs';
// Home page v10: dark editorial hero, varied section layouts, shorter page.
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function homeV10($) {
  const pg = $('#pg');
  pg.addClass('dark-top');
  // header: light logo on the dark bar
  pg.children('.hdr').find('img[src="/logo-dark.png"]').attr('src', '/logo-light.png');

  // ---- hero
  const hero = pg.children('section.pnl-hero').first();
  hero.attr('class', 'pnl-hero dh').attr('id', 'top').removeAttr('style');
  hero.html(`
<div class="dh-photo"><img src="/img/sme-group.jpg" alt="Business owners and their team talking in a shop" fetchpriority="high"></div>
<div class="dh-in"><div class="hero-txt">
<span class="dh-eyebrow">Websites · Automation · Team training</span>
<h1 class="r2">Helping African businesses<br>grow, work smarter<br><em>and achieve more.</em></h1>
<p class="r3">Websites, follow-up automation and team training that help your business grow with less effort.</p>
<div class="r4 dh-btns"><a href="/services" class="btn dh-primary">Explore our services <span aria-hidden="true">↗</span></a><a href="/team-training" class="btn dh-ghost">Train my team</a></div>
</div></div>`);

  // ---- sections by their opening text
  const S = pg.children('section');
  const by = re => S.filter((_, e) => re.test($(e).text().trim().replace(/\s+/g, ' '))).first();

  // marquee ticker removed
  by(/^Website design\s*Online visibility/).remove();

  // demos: dark full-bleed, horizontal swipe row
  by(/^See it in action/).addClass('demos');

  // industries: simple text list (no photo cards)
  const ind = by(/^Built for your industry/);
  if (ind.length) {
    const rows = [];
    ind.find('a[href^="/industries/"]').each((i, a) => {
      const t = $(a).find('div').filter((_, d) => $(d).children().length === 0 && $(d).text().trim());
      const title = t.eq(0).text().trim(), desc = t.eq(1).text().trim();
      rows.push(`<a class="ind-row" href="${$(a).attr('href')}"><span class="ind-n">${String(i + 1).padStart(2, '0')}</span><b>${esc(title)}</b><span class="ind-d">${esc(desc)}</span><i aria-hidden="true">→</i></a>`);
    });
    const head = ind.children().first();
    const h2 = head.find('h2').first().clone(), p = head.find('p').first().clone();
    h2.removeAttr('style'); p.removeAttr('style');
    const allLink = ind.find('a[href="/industries"]').first().attr('href') || '/industries';
    ind.attr('class', 'rv ind').html(`<div class="ind-in"><div class="ind-head"><span class="chip" style="font-size:13px;font-weight:600;border-radius:999px;padding:6px 14px">Built for your industry</span>${$.html(h2)}${$.html(p)}<a class="ind-all" href="${allLink}">All industries →</a></div><div class="ind-list">${rows.join('')}</div></div>`);
  }

  // training: full-bleed dark
  by(/^RetainLabs Training & Development/).addClass('trn');

  // website proof before the email results
  const resSec = pg.children('section.res').first();
  resSec.before(`<section class="rv pnl webs"><div class="webs-head"><div><span class="chip" style="font-size:13px;font-weight:600;border-radius:999px;padding:6px 14px">Websites we build</span><h2>Websites that turn visitors into <em>enquiries.</em></h2><p>Concept designs for the kinds of businesses we work with: clear services, WhatsApp built in and a simple way to get in touch.</p></div><a class="btn webs-all" href="/our-work#portfolio">See all website concepts <span aria-hidden="true">→</span></a></div><div class="webs-grid">${websiteCardsHome(['zuri', 'bright', 'ember'])}</div><p class="concept-note">Concept projects use fictional brands to show the type of site we build. They are not client work.</p></section>`);

  // results: drop the duplicated quote cards (testimonials follow)
  const res = pg.children('section.res').first();
  res.children('div').last().filter((_, e) => /Dorcas|ConvertKit|great help/.test($(e).text())).remove();

  // about: label the 200+ as founder experience
  pg.find('[data-count="200"]').parent().next().text('Projects completed, led by our founder');
  pg.find('.ticker,.tick').remove();
}
