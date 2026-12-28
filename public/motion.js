/* RetainLabs motion layer: progressive enhancement only. Nothing here changes content; with JS off or
   reduced motion on, the page reads exactly as written. */
(function(){
var reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var clamp=function(n,a,b){return Math.max(a,Math.min(b,n))};

/* 1. Scroll-linked word reveal. Words start faint and darken as the paragraph scrolls through view.
      Opt in with data-words, or it is applied to the two lead paragraphs below by their opening words. */
var LEADS=['Many businesses and organisations still struggle','RetainLabs was founded by'];
$$('p').forEach(function(p){var t=p.textContent.trim();if(LEADS.some(function(l){return t.indexOf(l)===0}))p.setAttribute('data-words','')});
var blocks=[];
if(!reduce){
 $$('[data-words]').forEach(function(el){
  var words=[];
  (function walk(n){[].slice.call(n.childNodes).forEach(function(c){
   if(c.nodeType===3){var frag=document.createDocumentFragment();
    c.textContent.split(/(\s+)/).forEach(function(part){if(!part)return;
     if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(part))}
     else{var s=document.createElement('span');s.className='w';s.textContent=part;words.push(s);frag.appendChild(s)}});
    n.replaceChild(frag,c)}
   else if(c.nodeType===1)walk(c)})})(el);
  if(words.length)blocks.push({el:el,words:words,n:words.length,lit:-1});
 });
}
var ticking=false;
function paintWords(){ticking=false;var vh=window.innerHeight;
 blocks.forEach(function(b){var r=b.el.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)return;
  var p=clamp((vh*.9-r.top)/((vh*.4)+r.height),0,1),k=Math.round(p*b.n);
  if(k===b.lit)return;b.lit=k;b.words.forEach(function(w,i){w.classList.toggle('on',i<k)})})}
function onScroll(){document.body.classList.toggle('scrolled',window.scrollY>24);if(!ticking){ticking=true;requestAnimationFrame(paintWords)}}
window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);onScroll();

/* 2. Cursor label. A small lime dot follows the pointer and grows into a labelled pill over
      cards, the hero background and the reveal paragraphs. Fine pointers only. */
if(!reduce&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
 var cur=document.createElement('div');cur.id='mcur';cur.setAttribute('aria-hidden','true');
 var lab=document.createElement('span');cur.appendChild(lab);document.body.appendChild(cur);
 var x=-100,y=-100,cx=x,cy=y,label='',mode='dot';
 function setMode(m,t){if(m===mode&&t===label)return;mode=m;label=t;cur.className=m;lab.textContent=t}
 document.addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;cur.style.opacity=1;
  var t=e.target;if(!t||!t.closest)return;
  if(t.closest('input,textarea,select,label'))return setMode('off','');
  var custom=t.closest('[data-cursor]');
  if(custom)return setMode('pill',custom.getAttribute('data-cursor'));
  if(t.closest('.mq'))return setMode('dot','');
  if(t.closest('a.lift,.lift a,.wk,.wkc'))return setMode('pill','View');
  if(t.closest('[data-words]'))return setMode('pill','Read');
  if(t.closest('a,button'))return setMode('dot','');
  if(t.closest('#top'))return setMode('pill','Scroll');
  setMode('dot','')},{passive:true});
 document.addEventListener('mouseleave',function(){cur.style.opacity=0});
 (function loop(){cx+=(x-cx)*.2;cy+=(y-cy)*.2;cur.style.transform='translate3d('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px,0) translate(-50%,-50%)';requestAnimationFrame(loop)})();
 document.documentElement.classList.add('has-cursor');
}
})();

/* 3. Result visuals: ring draws, bars grow, and result cards stack as you scroll (desktop). */
(function(){
var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
function play(card){
 $$('[data-ring]',card).forEach(function(c){c.style.strokeDashoffset=(527.8*(1-(+c.getAttribute('data-ring'))/100)).toFixed(1)});
 $$('[data-vbar]',card).forEach(function(b){b.style.height=b.getAttribute('data-vbar')+'%'});
 $$('[data-count]',card).forEach(function(el){if(el.getAttribute('data-done'))return;el.setAttribute('data-done','1');var to=+el.getAttribute('data-count'),t0=null;(function f(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/1500,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(performance.now())})}
var cards=$$('[data-stack]');
if(!cards.length)return;
if(reduce||!('IntersectionObserver' in window)){cards.forEach(function(c){play(c);$$('[data-count]',c).forEach(function(e){e.textContent=e.getAttribute('data-count')})});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){play(e.target);io.unobserve(e.target)}})},{threshold:.35});
cards.forEach(function(c){io.observe(c)});
if(window.matchMedia('(min-width:900px)').matches){
 cards.forEach(function(c,i){c.style.position='sticky';c.style.top=(96+i*16)+'px';c.style.alignSelf='flex-start'});
}
})();

/* 4. Tabs: [data-tabs] > .tabs-nav [role=tab] + [role=tabpanel]. Without JS every panel simply stacks. */
(function(){
var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
$$('[data-tabs]').forEach(function(root){
 var tabs=$$('[role=tab]',root),panels=$$('[role=tabpanel]',root);if(tabs.length!==panels.length||!tabs.length)return;
 function go(i,focus){tabs.forEach(function(t,k){var on=k===i;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;panels[k].hidden=!on});if(focus)tabs[i].focus()}
 tabs.forEach(function(t,i){t.addEventListener('click',function(){go(i)});
  t.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go((i+1)%tabs.length,1);else if(e.key==='ArrowLeft')go((i+tabs.length-1)%tabs.length,1)})});
 go(0);
});
})();
