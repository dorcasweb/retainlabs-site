(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
// ---- nav
$$('.dd').forEach(function(dd){var b=$('.dd-btn',dd),p=$('.dd-panel',dd);
 b.addEventListener('click',function(e){e.stopPropagation();var hover=window.matchMedia('(hover:hover) and (min-width:1181px)').matches;if(hover&&b.dataset.href){location.href=b.dataset.href;return}var open=hover?true:p.hidden;closeAll();if(open){p.hidden=false;b.setAttribute('aria-expanded','true')}});
 if(window.matchMedia('(hover:hover) and (min-width:1181px)').matches){dd.addEventListener('mouseenter',function(){closeAll();p.hidden=false;b.setAttribute('aria-expanded','true')});var t;dd.addEventListener('mouseenter',function(){clearTimeout(t)});dd.addEventListener('mouseleave',function(){t=setTimeout(closeAll,380)})}});
function closeAll(){$$('.dd-panel').forEach(function(p){p.hidden=true});$$('.dd-btn').forEach(function(b){b.setAttribute('aria-expanded','false')})}
document.addEventListener('click',closeAll);document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
var tg=$('.nav-toggle'),nav=$('#mainnav');if(tg)tg.addEventListener('click',function(e){e.stopPropagation();var o=nav.classList.toggle('open');tg.setAttribute('aria-expanded',o)});
// ---- FAQ (static pages with data-faq; home page style accordions)
$$('[data-faq]').forEach(function(f){var q=$('.faq-q',f),a=$('.faq-a',f);if(!q||!a)return;q.addEventListener('click',function(){var o=a.hidden;a.hidden=!o;f.classList.toggle('open',o)})});
// home page accordion: every answer is in the DOM, JS shows one at a time
(function(){var btns=$$('button').filter(function(b){return /\+$/.test(b.textContent.trim())&&!b.closest('[data-faq]')&&b.nextElementSibling&&b.nextElementSibling.tagName==='DIV'});
 function paint(b,open){var ic=b.lastElementChild;b.setAttribute('aria-expanded',String(open));if(ic&&ic.tagName==='SPAN'){ic.style.background=open?'#02292E':'#F1F5EA';ic.style.color=open?'#fff':'#02292E';ic.style.transform=open?'rotate(45deg)':'none';ic.style.transition='transform .2s'}}
 btns.forEach(function(b,i){var a=b.nextElementSibling;a.hidden=i!==0;paint(b,i===0);b.addEventListener('click',function(){var o=a.hidden;btns.forEach(function(x){x.nextElementSibling.hidden=true;paint(x,false)});if(o){a.hidden=false;paint(b,true)}})})})();
// ---- home tabs
$$('[data-tabs]').forEach(function(w){var tabs=$$('[data-tab]',w),panels=$$('[data-panel]',w);tabs.forEach(function(t){t.addEventListener('click',function(){var i=t.getAttribute('data-tab');tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.style.background=on?'#02292E':'#fff';x.style.color=on?'#fff':'#02292E'});panels.forEach(function(p){var on=p.getAttribute('data-panel')===i;p.hidden=!on;p.style.display=on?'flex':'none'})})})});
// ---- chips on quote form
var chosen={};$$('#quote button[type=button]').forEach(function(b){b.addEventListener('click',function(){var k=b.textContent.trim();chosen[k]=!chosen[k];b.style.background=chosen[k]?'#02292E':'#fff';b.style.color=chosen[k]?'#fff':'#02292E';var tr=document.getElementById('tr-fields');if(tr){var on=!!chosen['Corporate training'];tr.hidden=!on;tr.style.display=on?'flex':'none'}})});
// ---- forms
function post(url,data,btn,msgHost,ok){var old=btn.innerHTML;btn.style.pointerEvents='none';btn.style.opacity='.7';
 var m=msgHost.querySelector('.form-msg');if(!m){m=document.createElement('div');m.className='form-msg';msgHost.appendChild(m)}m.textContent='Sending…';m.style.color='#4A6063';
 fetch(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)}).then(function(r){return r.json().catch(function(){return{}}).then(function(j){return{ok:r.ok,j:j}})}).then(function(x){
  btn.style.pointerEvents='';btn.style.opacity='';
  if(x.ok){m.style.color='#4F7A00';m.textContent=ok;if(data.kind==='quote')location.href='/thank-you';}else{m.style.color='#B42318';m.textContent=(x.j&&x.j.error)||'Something went wrong. Please try again or message us on WhatsApp.'}
 }).catch(function(){btn.style.pointerEvents='';btn.style.opacity='';m.style.color='#B42318';m.textContent='Network error. Please try again or message us on WhatsApp.'})}
$$('[data-nl]').forEach(function(a){var host=a.parentElement,input=$('input[type=email]',host);a.addEventListener('click',function(e){e.preventDefault();
 if(!input.value||!input.checkValidity()){input.reportValidity();return}
 post('/api/subscribe',{email:input.value,page:location.pathname},a,host.parentElement,'Thank you. Check your inbox to confirm.')})});
$$('[data-submit]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();
 var root=a.closest('section')||document;var vals=$$('input,textarea',root).map(function(i){return i.value.trim()});var names=$$('input,textarea',root).map(function(i){return (i.getAttribute('placeholder')||i.id||'')});
 var d={kind:'quote',interests:Object.keys(chosen).filter(function(k){return chosen[k]}),fields:{},page:location.pathname};names.forEach(function(n,i){d.fields[n]=vals[i]});
 var any=vals.filter(Boolean).length;if(any<2){var m=a.parentElement.querySelector('.form-msg')||document.createElement('div');m.className='form-msg';m.style.color='#B42318';m.textContent='Please add your name and how to reach you.';a.parentElement.appendChild(m);return}
 var hasEmail=vals.some(function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)});
 if(!hasEmail){var txt='Hi RetainLabs, I would like a quote.'+(d.interests.length?' I need help with: '+d.interests.join(', ')+'.':'')+' '+vals.filter(Boolean).join(' / ');
  window.open('https://wa.me/2347031569653?text='+encodeURIComponent(txt),'_blank','noopener');return}
 post('/api/contact',d,a,a.parentElement,'Thank you. We have received your request and will reply using the details you gave.')})});
// ---- calculator (Free Tools)
var calc=$$('input').filter(function(i){return /e\.g\. (400|25,000|15)/.test(i.placeholder)});
if(calc.length===3){var out=$$('span').filter(function(s){return /^₦0$/.test(s.textContent.trim())})[0];
 var f=function(){var n=function(i){return parseFloat(i.value.replace(/,/g,''))||0};var r=n(calc[0])*n(calc[1])*(n(calc[2])/100);out.textContent='₦'+Math.round(r).toLocaleString('en-NG')};calc.forEach(function(i){i.addEventListener('input',f)});
 var sec=out.closest('section');if(sec)sec.id='calculator'}

// ---- motion + work filter
document.documentElement.classList.add('js');
$$('[data-wf]').forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-wf');
 $$('[data-wf]').forEach(function(x){var on=x===b;x.setAttribute('aria-pressed',on);x.style.background=on?'#02292E':'#fff';x.style.color=on?'#fff':'#02292E';x.style.borderColor=on?'#02292E':'#D5DECB'});
 $$('.wk').forEach(function(c){c.hidden=!(k==='all'||c.getAttribute('data-cat')===k)});var r=$('#wkrow');if(r)r.scrollLeft=0})});
function count(el){var to=+el.getAttribute('data-count'),t0=null;function f(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/1400,1),e=1-Math.pow(1-p,3);el.textContent=Math.round(to*e);if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var n=e.target;io.unobserve(n);
  if(n.classList.contains('stg'))n.classList.add('in');
  $$('[data-count]',n).forEach(count);$$('[data-bar]',n).forEach(function(b){b.style.width=b.getAttribute('data-bar')+'%'})})},{threshold:.2});
 $$('.stg').forEach(function(n){io.observe(n)});
}else{$$('[data-count]').forEach(function(el){el.textContent=el.getAttribute('data-count')});$$('[data-bar]').forEach(function(b){b.style.width=b.getAttribute('data-bar')+'%'})}
})();
