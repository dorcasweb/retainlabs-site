import fs from 'fs'; import * as cheerio from 'cheerio';
const SRC='/home/claude/live/out';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const escA=s=>esc(s).replace(/"/g,'&quot;');
function load(file,state){
  const raw=fs.readFileSync(`${SRC}/${file}`,'utf8');
  const script=[...raw.matchAll(/<script[^>]*data-dc-script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes('class Component'));
  const code=`class DCLogic{constructor(){this.state=${JSON.stringify(state)};this.props={};} setState(){}}\n${script}\nreturn new Component();`;
  const comp=new Function(code)();
  const vals=comp.renderVals(); if(Array.isArray(vals.faqs)) vals.faqs.forEach(f=>f.open=true);
  return {raw,vals};
}
function ev(expr,scope){return new Function('s',`with(s){return (${expr})}`)(scope);}
function walk($,node,scope,out){
  if(node.type==='text'){out.push(node.data.replace(/\{\{([^}]*)\}\}/g,(_,e)=>{const v=ev(e,scope);return v==null||v===false?'':esc(typeof v==='function'?'':v)}));return;}
  if(node.type==='comment'){return;}
  if(node.type!=='tag'){return;}
  const n=node.name;
  if(n==='sc-for'){const list=ev(node.attribs.list.replace(/^\{\{|\}\}$/g,''),scope)||[];const as=node.attribs.as;list.forEach((it,i)=>{const sc=Object.create(scope);sc[as]=it;sc.index=i;node.children.forEach(c=>walk($,c,sc,out))});return;}
  if(n==='sc-if'){const v=ev(node.attribs.value.replace(/^\{\{|\}\}$/g,''),scope);if(v)node.children.forEach(c=>walk($,c,scope,out));return;}
  let attrs='';
  for(const [k,v] of Object.entries(node.attribs)){
    if(k.startsWith('hint-'))continue;
    const m=v.match(/^\{\{([^}]*)\}\}$/);
    if(m){const val=ev(m[1],scope);
      if(typeof val==='function'){continue;}
      if(val===false||val==null){continue;}
      attrs+=` ${k}="${escA(val)}"`;continue;}
    attrs+=` ${k}="${escA(v.replace(/\{\{([^}]*)\}\}/g,(_,e)=>{const x=ev(e,scope);return x==null||x===false?'':x}))}"`;
  }
  const VOID=['img','input','br','hr','meta','link'];
  if(VOID.includes(n)){out.push(`<${n}${attrs}>`);return;}
  out.push(`<${n}${attrs}>`);node.children.forEach(c=>walk($,c,scope,out));out.push(`</${n}>`);
}
export function renderPage(file,state={}){
  const {raw,vals}=load(file,state);
  const x=raw.split('<x-dc>')[1].split('</x-dc>')[0];
  const style=(x.match(/<helmet>[\s\S]*?<style>([\s\S]*?)<\/style>/)||[])[1]||'';
  const body=x.replace(/<helmet>[\s\S]*?<\/helmet>/,'');
  const $=cheerio.load(`<div id=root>${body}</div>`,{xml:false},false);
  const out=[];$('#root').contents().each((_,c)=>walk($,c,vals,out));
  const title=(raw.match(/<title>(.*?)<\/title>/)||[])[1]||'RetainLabs';
  return {html:out.join(''),style,title};
}
if(process.argv[2]){const r=renderPage(process.argv[2]);console.log(r.title,r.html.length,r.style.length);fs.writeFileSync('/tmp/t.html',r.html)}
