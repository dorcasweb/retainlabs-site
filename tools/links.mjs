import fs from 'fs'; import * as cheerio from 'cheerio'; import {renderPage} from './render.mjs';
const files=fs.readdirSync('/home/claude/live/out').filter(f=>f.endsWith('.dc.html')&&!f.includes('--Mobile'));
const cnt={};
for(const f of files){const {html}=renderPage(f);const $=cheerio.load(html);
 $('a,button').each((_,a)=>{const t=$(a).text().replace(/\s+/g,' ').trim().slice(0,60);const h=$(a).attr('href')||'(btn)';const k=h+' | '+t;cnt[k]=(cnt[k]||0)+1;});}
Object.entries(cnt).sort((a,b)=>b[1]-a[1]).forEach(([k,v])=>console.log(v,k));
