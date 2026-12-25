// Post-pass over src/fragments/*.html: fixes that the design export gets wrong.
// Run after `node tools/build.mjs` (npm run regen does both).
import fs from 'node:fs';
import * as cheerio from 'cheerio';
import {relatedFor,relatedSection,platforms,industry,wording,guideCards,chrome,pricing} from './site-v3.mjs';
import * as V4 from './home-v4.mjs';
import {growth,hello,numbers,builtFor,faqExtra} from './home-v3.mjs';
import {channelCards,workSection,resultsBody,playbooksSection,faqKeep,newsletterCopy} from './home-sections.mjs';
const dir='src/fragments/';
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.html'));
const txt=($,e)=>$(e).text().replace(/\s+/g,' ').trim();
let n=0;
for(const f of files){
  let html=fs.readFileSync(dir+f,'utf8');
  html=html.replace(/Klaviyo, Mailchimp and HubSpot/g,'Klaviyo, Mailchimp, HubSpot, ActiveCampaign, Omnisend, Brevo, MailerLite, GoHighLevel, Keap and more');
  const $=cheerio.load(`<div id="r">${html}</div>`,{xml:false},false);
  const name=f.replace('.html','');
  // 1. in-page anchors that did not exist in the design
  const idSection=(id,test)=>{ if($(`#${id}`).length)return; $('#r section, #r h2').each((_,s)=>{ if($(`#${id}`).length)return; if(test(txt($,s))){ $(s).attr('id',id); n++; } }); };
  if(name==='Our-Work'){ idSection('portfolio',t=>/^All[A-Z]/.test(t)||/^All /.test(t)); idSection('reviews',t=>/^What clients say/.test(t)); }
  if(name==='About'){ idSection('mission',t=>/^Our mission/.test(t)); idSection('how',t=>/^What we believe/.test(t)); idSection('founder',t=>/^A note from the founder/.test(t)); }
  if(name==='Free-Tools'){ const inp=$('#r input').filter((_,i)=>/e\.g\. (400|25,000|15)/.test($(i).attr('placeholder')||'')).first(); const s=inp.closest('section'); if(s.length&&!s.attr('id')){s.attr('id','calculator');n++;} }
  // 2. wrong destinations
  $('#r a').each((_,a)=>{ const $a=$(a),t=txt($,a),h=$a.attr('href')||'';
    if(/^See our work$/i.test(t)&&h==='/pricing'){ $a.attr('href','/our-work'); n++; }
    if(/^Try the Calculator$/i.test(t)&&h.startsWith('/contact')){ $a.attr('href','/free-tools#calculator'); n++; }
    // 3. contact form submit button had no handler
    if(/^Send my request/.test(t)&&h==='#top'){ $a.attr('href','#'); $a.attr('data-submit',''); n++; }
    // 4. decorative mock-up cards that were links to #top
    if(h==='#top'&&name==='Blog--Post-Template'||(h==='#top'&&/^(14-day follow-up plan|Ada's Store|Welcome flow revenue)/.test(t))){ if(!/^(Day |Why |What )/.test(t)&&$a.closest('nav').length===0&&$a.closest('[data-toc]').length===0&&!/^(Home|Logo)$/.test(t)&&t.length>20&&!$a.hasClass('btn')){ const st=$a.attr('style')||''; $a.replaceWith(`<div style="${st}">${$a.html()}</div>`); n++; } }
  });
  // 5. home page: fake article/guide cards
  if(name==='Main'||name==='Home'){
    $('#r a[href="/blog"]').each((_,a)=>{ const $a=$(a),t=txt($,a);
      if(/DTC Retention Playbook|Orchestration Playbook|Retention over acquisition|five flows every DTC|welcome flow is losing/.test(t)){
        let inner=$a.html().replace(/Read the guide →/g,'Coming soon').replace(/(\d+ min read)/g,'Coming soon');
        $a.replaceWith(`<div style="${$a.attr('style')||''}">${inner}</div>`); n++; } });
  }

  // ---- home page rework (see tools/home-sections.mjs)
  if(name==='Main'&&!html.includes('<!--home-v2-->')){
    const secs=()=>$('#r section').toArray();
    const by=(t)=>$(secs().find(s=>txt($,s).startsWith(t)));
    const hero=by('Websites, email, SMS');
    // hero copy
    $('#r p').each((_,p)=>{ if(txt($,p).startsWith('RetainLabs is an all-in-one growth studio')) $(p).text('Stop losing customers after the first message. We build the website, WhatsApp, email, SMS, CRM and AI automation that turns inquiries into orders and one-time buyers into repeat customers.'); });
    // platforms: broader list
    const plat=by('Platforms we work with');
    const names=['Klaviyo','HubSpot','Mailchimp','ActiveCampaign','Omnisend','Brevo','ConvertKit','Drip','MailerLite','GoHighLevel','Keap','Kajabi','WhatsApp Business','Shopify','WooCommerce','WordPress'];
    const pill=n=>`<span style="white-space:nowrap;background:#fff;border:1px solid #E3E9DC;border-radius:999px;padding:12px 26px;font-weight:600;font-size:16px;color:#2F4A4E">${n}</span>`;
    plat.find('.mq').html(names.map(pill).join('')+names.map(pill).join(''));
    // channels
    const ch=by('One growth system');
    ch.find('div[style*="grid-template-columns"]').first().append(channelCards);
    ch.find('p').first().text('Your website, WhatsApp, email, SMS, CRM and AI automation work together, so customers hear from you at the right moment.');
    // start paths
    let startH=by('How would you like to start');
    startH.html(startH.html().replace('Grow with one connected system','Win customers and keep them').replace('We build your website, email, SMS, CRM and automation together, so inquiries become orders and past buyers come back.','We build your website, WhatsApp, email, SMS, CRM and AI automation as one system, so inquiries become orders and past buyers come back.').replace('See our services','Build my system').replace('Train your staff to follow up well','Train your team to follow up well').replace('See team training','Train my team'));
    // results
    const res=by('Results we can');
    const kids=res.children().toArray();
    $(kids[0]).after('<p style="margin:-12px 0 22px;font-size:17px;line-height:1.6;color:#4A6063;max-width:620px">Real numbers from real client work. Yours could be next.</p>');
    $(kids[1]).replaceWith(resultsBody);
    // work
    const work=by('Recent work'); work.replaceWith(workSection);
    // offer: no price on the home page
    const off=by('Featured offer');
    off.html(off.html().replace(/<div style="font-size:15px;color:#2F4A4E">Price<div[^>]*>From ₦450,000<\/div><\/div>/,'<div style="font-size:15px;color:#2F4A4E;max-width:240px;line-height:1.45">Fixed scope, agreed before we start. Free quote in one working day.</div>').replace('Featured offer','A simple way to start').replace('Start a 14-Day Reset','Get my 14-Day Reset quote'));
    // training photo
    $('#training img').each((_,i)=>{ if(($(i).attr('src')||'').includes('/img/training.jpg')) $(i).attr({src:'/img/training-1.jpg',alt:'Dorcas Oni leading a team training session'}).css('object-position','50% 28%'); });
    // quote box copy
    $('#r p').each((_,p)=>{ if(/Tick what applies/.test(txt($,p))) $(p).html('Tick what applies and we will send your free quote within one working day. Prefer a chat? <a href="https://wa.me/2347031569653" target="_blank" rel="noopener" style="color:#4F7A00;font-weight:600;text-decoration:underline">Message us on WhatsApp</a>.'); });
    // training: photo goes to the top of the right column
    const tr=$('#training'); const imgBox=tr.find('img').first().closest('div[style*="margin-top:8px"]');
    if(imgBox.length){ const rc=tr.find('div[style*="flex:1 1 380px"]').first(); imgBox.find('div').first().css('height','300px'); imgBox.css('margin-top','0'); imgBox.remove(); rc.prepend(imgBox); }
    // free-tools strip: playbook cards link to the guides
    const GL={'The DTC Retention Playbook':'/resources/guides/dtc-retention-playbook','Email + SMS Orchestration Playbook':'/resources/guides/email-sms-orchestration'};
    $('#r div[style*="border-radius:24px"]').each((_,d)=>{ const t=txt($,d); for(const k in GL){ if(t.startsWith(k)&&/Coming soon$/.test(t)&&$(d).find('a').length===0&&$(d).children().length<=5){ const st=$(d).attr('style')||''; let inner=$(d).html().replace(/Coming soon/,'Read the guide →'); $(d).replaceWith(`<a href="${GL[k]}" class="lift" style="${st}">${inner}</a>`); } } });
    // playbooks
    by('Ideas to grow on').replaceWith(playbooksSection);
    // faq: keep two
    $('#r button').each((_,b)=>{ const q=txt($,b).replace(/\s*\+$/,''); if(/\+$/.test(txt($,b))&&!faqKeep.includes(q)&&$(b).nextAll('div').length) $(b).parent().remove(); });
    // newsletter
    const nl=by('Newsletter');
    nl.find('span').first().text(newsletterCopy.badge);
    nl.find('h2').first().html(newsletterCopy.h);
    nl.find('p').first().text(newsletterCopy.p);
    nl.find('a[data-nl]').text(newsletterCopy.btn);
    nl.find('div').filter((_,d)=>/^Free\./.test(txt($,d))&&$(d).children().length===0).first().text(newsletterCopy.fine);
    // reorder sections: explain first, then prove, then offer
    const order=['Websites, email, SMS','Platforms we work with','One growth system','Every customer deserves','How would you like to start','Results we can','Check your numbers','Built for businesses','Team training','About RetainLabs','A simple way to start','Free playbooks','Questions','Tell us what you need','Ready to grow','Free newsletter'];
    const list=order.map(t=>by(t)).map(x=>x.get(0));
    if(list.every(Boolean)&&new Set(list.map(e=>e.parent)).size===1){ const first=list[0]; $(first).before('<i id="homemark"></i>'); list.forEach(e=>$(e).remove()); let ref=$('#homemark'); list.forEach(e=>{ref.after(e); ref=$(e);}); $('#homemark').remove(); }
    $('#r').append('<!--home-v2-->');
    if(!(list.every(Boolean)&&new Set(list.map(e=>e.parent)).size===1)) console.log('home reorder skipped; missing:',order.filter((t,i)=>!list[i]),'parents:',new Set(list.filter(Boolean).map(e=>e.parent)).size);
  }

  // ---- home v3: calmer layout
  if(name==='Main'&&!$('#r').html().includes('<!--home-v3-->')){
    const secs3=()=>$('#r section').toArray();
    const by3=(t)=>$(secs3().find(s=>txt($,s).startsWith(t)));
    by3('One growth system').html(growth);
    by3('Every customer deserves').html(hello);
    by3('Check your numbers').html(numbers);
    by3('Built for businesses').html(builtFor);
    // results: one case study, link to the rest
    const res3=by3('Results we can');
    const cards=res3.find('div[style*="flex-wrap:wrap;gap:16px"]').filter((_,d)=>$(d).children().length===2).first();
    if(cards.length){ cards.children().last().remove(); cards.children().first().css('flex','1 1 100%'); }
    res3.find('a[href="#quote"]').before('<a href="/our-work" style="font-weight:600;font-size:16px;color:#02292E;border-bottom:2px solid #AEDC31;padding-bottom:3px;margin-right:8px">See all case studies</a>');
    // recent work lives on /our-work
    $('#work').remove();
    // faq: add five more
    const items=$('#r button[aria-expanded]').filter((_,b)=>/\+$/.test(txt($,b))).map((_,b)=>$(b).parent().get(0)).get();
    if(items.length){ const tpl=$(items[0]); let last=$(items[items.length-1]);
      for(const [q,a] of faqExtra){ const c=tpl.clone(); const btn=c.find('button'); const sp=btn.find('span').clone(); btn.empty().text(q).append(sp); c.children('div').last().text(a); last.after(c); last=c; } }
    $('#r').append('<!--home-v3-->');
  }

  // ---- home v4: repositioned (digital growth, automation and training)
  if(name==='Main'&&!$('#r').html().includes('<!--home-v4-->')){
    const secs4=()=>$('#r section').toArray();
    const by4=(t)=>$(secs4().find(s=>txt($,s).startsWith(t)));
    const hs=by4('Websites, email, SMS');
    const dot='<span style="width:8px;height:8px;border-radius:50%;background:#4F7A00"></span>';
    hs.find('.r1').html(dot+V4.hero.eyebrow);
    hs.find('h1').html(V4.hero.h1).css('font-size','64px');
    hs.find('p.r3').text(V4.hero.p);
    const bt=hs.find('.r4 a');
    bt.eq(0).attr('href','/services').contents().first().replaceWith('Explore Our Services');
    bt.eq(1).attr('href','/team-training').contents().first().replaceWith('Train My Team');
    hs.find('p.r4').last().html(V4.hero.trust);
    const plat=by4('Platforms we work with');
    plat.find('*').filter((_,e)=>$(e).children().length===0&&/^Platforms we work with$/.test(txt($,e))).text('Powered by tools your business already knows and trusts');
    const names=['Google Business Profile','HubSpot','Klaviyo','Shopify','WordPress','WhatsApp Business','Mailchimp','ActiveCampaign','Brevo','WooCommerce','GoHighLevel','MailerLite','Omnisend','ConvertKit'];
    const pill=n=>`<span style="white-space:nowrap;background:#fff;border:1px solid #E3E9DC;border-radius:999px;padding:12px 26px;font-weight:600;font-size:16px;color:#2F4A4E">${n}</span>`;
    plat.find('.mq').html(names.map(pill).join('')+names.map(pill).join(''));
    const res=by4('Results we can');
    res.find('h2').first().html('Good work should produce <em style="font-family:\'Instrument Serif\',Georgia,serif;font-weight:400;font-size:1.12em;color:#4F7A00">measurable results.</em>');
    res.find('p').first().text('Real numbers from real client work, measured against what matters to the business.');
    { const card=(tag,h,sub,visual,tags)=>`<div class="lift stg" data-stack style="flex:1 1 100%;background:#fff;border:1px solid #E3E9DC;border-radius:32px;padding:16px;display:flex;flex-wrap:wrap;gap:20px;box-sizing:border-box"><div style="flex:1 1 260px;min-width:0;padding:12px 10px 10px;display:flex;flex-direction:column;gap:12px;justify-content:center"><div style="align-self:flex-start;background:#F1F5EA;border-radius:999px;padding:6px 12px;font-size:13px;font-weight:600;color:#2F4A4E">${tag}</div><div style="font-weight:700;font-size:26px;line-height:1.2;letter-spacing:-0.015em">${h}</div><div style="font-size:15px;line-height:1.55;color:#4A6063">${sub}</div></div><div style="flex:1 1 300px;min-width:0;border-radius:22px;min-height:280px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;${visual.bg}">${visual.html}</div></div>`;
      const ring=`<div style="position:relative;width:200px;height:200px"><svg viewBox="0 0 200 200" width="200" height="200" style="transform:rotate(-90deg)"><circle cx="100" cy="100" r="84" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="16"/><circle data-ring="71" cx="100" cy="100" r="84" fill="none" stroke="#AEDC31" stroke-width="16" stroke-linecap="round" stroke-dasharray="527.8" stroke-dashoffset="527.8" style="transition:stroke-dashoffset 1.6s cubic-bezier(.2,.7,.2,1)"/></svg><div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff"><div style="font-size:52px;font-weight:700;letter-spacing:-0.03em;line-height:1"><span data-count="71">0</span>%</div><div style="font-size:12px;margin-top:6px;color:#C9D6D3">of launch revenue<br>came from email</div></div></div>`;
      const vb=(label,val,pct,col)=>`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;height:100%;justify-content:flex-end"><div style="font-size:14px;font-weight:700;color:#fff">${val}</div><div data-vbar="${pct}" style="width:74px;height:0;border-radius:14px 14px 4px 4px;background:${col};transition:height 1.4s cubic-bezier(.2,.7,.2,1)"></div><div style="font-size:12px;color:#B9C9C6">${label}</div></div>`;
      const bars=`<div style="display:flex;gap:46px;align-items:flex-end;height:210px;padding-top:10px">${vb('Before','800 subscribers',27,'#5E7C80')}${vb('After','3,000 subscribers',100,'#AEDC31')}</div><div style="position:absolute;right:20px;top:18px;background:#AEDC31;color:#02292E;border-radius:999px;padding:7px 14px;font-weight:700;font-size:15px">+275%</div>`;
      const cards=card('Ecommerce · Emerging bag brand',"71% of a bag brand's launch revenue came from email.",'A sequenced email and SMS plan built around the launch, so the people who had already asked to hear from the brand were the ones who bought first.',{bg:'background:#02292E',html:ring})+card('Ecommerce · Emerging bag brand','An email list that grew from 800 to 3,000 subscribers.','Social stories, referral prompts and a clear sign-up offer turned attention into a list the brand owns, up 275%.',{bg:'background:#143F45',html:bars});
      res.find('div.lift.stg').first().attr('data-stack','').parent().append(cards); }
    const abImgs=['/img/founder-portrait.jpg','/img/training-2.jpg','/img/founder-desk.jpg'];
    const faqS=by4('Questions, answered');
    const keep6=[0,3,4,6,7,9];
    const faqItems=faqS.find('button[aria-expanded]').map((_,b)=>$(b).parent().get(0)).get();
    if(faqItems.length){ const tpl=$(faqItems[0]); faqItems.forEach(x=>$(x).remove()); const host=faqS.find('div[style*="flex-direction:column;gap:10px"]').first(); for(const [q,a] of V4.faqs.filter((_,i)=>keep6.includes(i))){ const c=tpl.clone(); const btn=c.find('button'); const sp=btn.find('span').clone(); btn.empty().text(q).append(sp); c.children('div').last().text(a); host.append(c); } }
    faqS.find('h2').first().html('Questions you <em style="font-family:\'Instrument Serif\',Georgia,serif;font-weight:400;font-size:1.12em;color:#4F7A00">may have.</em>');
    const quote=by4('Tell us what you need');
    const chipT=['Website design','Online visibility and SEO','Email and customer retention','CRM and AI automation','Corporate training','Not sure yet'];
    quote.find('button[type=button]').each((i,b)=>{ if(chipT[i]) $(b).text(chipT[i]); });
    const cta=by4('Ready to grow');
    cta.find('h2').html(V4.cta.h);
    cta.find('h2').after(`<p style="margin:0;max-width:620px;font-size:18px;line-height:1.6;color:#C9D6D3">${V4.cta.p}</p>`);
    const nl=by4('Free newsletter');
    nl.find('h2').first().text('Smarter ways to grow your business, delivered to your inbox.');
    nl.find('p').first().text('The Follow-Up Brief: practical insights on digital marketing, business automation, AI, customer retention and workplace productivity.');
    nl.find('a[data-nl]').text('Subscribe');
    const mk=h=>$(h).get(0);
    const testi=(()=>{ try{ const ow=cheerio.load(fs.readFileSync('src/fragments/Our-Work.html','utf8')); const cards=ow('div').filter((_,d)=>/^★★★★★ 5\.0/.test(ow(d).text().trim())&&ow(d).text().length>110&&ow(d).text().length<420&&!ow(d).find('div').filter((_,x)=>/^★★★★★ 5\.0/.test(ow(x).text().trim())&&ow(x).text().length>110).length).toArray().slice(0,3); if(!cards.length) return null; const items=cards.map(c=>'<div style="flex:1 1 320px;background:#fff;border:1px solid #E3E9DC;border-radius:24px;padding:28px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box">'+ow(c).html()+'</div>').join(''); return '<section class="rv" style="max-width:1240px;margin:0 auto;padding:48px 24px;box-sizing:border-box"><div style="text-align:center;margin-bottom:36px"><h2 style="margin:0;font-size:44px;line-height:1.07;letter-spacing:-0.03em">What clients <em style="font-family:\'Instrument Serif\',Georgia,serif;font-weight:400;font-size:1.12em;color:#4F7A00">say</em></h2></div><div style="display:flex;flex-wrap:wrap;gap:20px">'+items+'</div></section>'; }catch(e){ return null; } })();
    hs.find('img[src="/img/shop.jpg"]').parent().parent().append(V4.badge);
    const keep=[hs.get(0),mk(V4.ticker),plat.get(0),mk(V4.ways),mk(V4.services),mk(V4.solutions),mk(V4.industries),mk(V4.training),mk(V4.packages),res.get(0),...(testi?[mk(testi)]:[]),mk(V4.about(abImgs)),faqS.get(0),quote.get(0)];
    // newsletter moves into the footer
    $('#r footer').first().children().first().prepend('<div style="flex:0 0 100%;box-sizing:border-box;padding:0 0 28px;display:flex;flex-wrap:wrap;gap:16px 40px;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(255,255,255,.14);margin-bottom:28px"><div style="flex:1 1 320px"><div style="font-weight:700;font-size:20px;color:#fff">The Follow-Up Brief</div><div style="font-size:14.5px;line-height:1.5;color:#B9C9C6">Practical ideas on digital marketing, automation and AI. Free, one idea per issue.</div></div><div style="flex:1 1 380px;display:flex;gap:10px"><input type="email" placeholder="you@company.com" style="flex:1;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;border-radius:999px;padding:13px 20px;font-size:15px;font-family:inherit"><a href="#" data-nl="" style="background:#AEDC31;color:#02292E;border-radius:999px;padding:13px 24px;font-weight:700;font-size:15px">Subscribe</a></div></div>');
    if(keep.every(Boolean)){
      const first=secs4()[0]; $(first).before('<i id="homemark"></i>');
      secs4().forEach(e=>{ if(!keep.includes(e)) $(e).remove(); });
      keep.forEach(e=>{ if(e.parent) $(e).remove(); });
      let ref=$('#homemark'); keep.forEach(e=>{ ref.after(e); ref=$(e); }); $('#homemark').remove();
      $('#r').append('<!--home-v4-->');
    } else console.log('home v4 skipped');
  }

  // ---- sitewide v3
  platforms($,name,txt); industry($,name,txt); 
  { const rk=relatedFor(name); if(rk){ const sec=$('#r section').toArray().find(x=>/^Related\s*reading/.test(txt($,x))); if(sec) $(sec).replaceWith(relatedSection(rk)); } }
  $('#r').find('div').filter((_,d)=>$(d).children().length===0&&/^Guide · Live$/.test(txt($,d))&&/Segmentation/.test(txt($,$(d).parent()))).each((_,d)=>$(d).text('Guide · Coming soon'));
  wording($); guideCards($,txt); chrome($,txt); if(name==='Pricing') pricing($,txt);

  fs.writeFileSync(dir+f,$('#r').html());
}
console.log('fixes applied:',n);
