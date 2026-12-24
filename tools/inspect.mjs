import * as cheerio from 'cheerio'; import {renderPage} from './render.mjs';
for(const f of process.argv.slice(2)){const {html}=renderPage(f);const $=cheerio.load(html);
console.log('==',f);
$('form,input,textarea,select').each((_,e)=>console.log(e.name,$(e).attr('type')||'',$(e).attr('placeholder')||'',$(e).attr('name')||'',$(e).parent().text().replace(/\s+/g,' ').slice(0,50)));
$('[id]').each((_,e)=>console.log('id',$(e).attr('id')));}
