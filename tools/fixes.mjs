// Post-pass over src/fragments/*.html: fixes that the design export gets wrong.
// Run after `node tools/build.mjs` (npm run regen does both).
import fs from 'node:fs';
import * as cheerio from 'cheerio';
const dir='src/fragments/';
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.html'));
const txt=($,e)=>$(e).text().replace(/\s+/g,' ').trim();
let n=0;
for(const f of files){
  let html=fs.readFileSync(dir+f,'utf8');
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
  fs.writeFileSync(dir+f,$('#r').html());
}
console.log('fixes applied:',n);
