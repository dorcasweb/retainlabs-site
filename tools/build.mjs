import fs from 'fs'; import * as cheerio from 'cheerio'; import {renderPage} from './render.mjs';
const SRC='/home/claude/live/out';
const PAGES={
 'Main':['/','RetainLabs | Digital Growth, Business Automation & Corporate Training','RetainLabs helps African businesses grow through website development, digital marketing, CRM, AI automation and practical corporate training.'],
 'Services':['/services','Services | RetainLabs','Retention systems, website design and fixes, email and lifecycle setup, and marketing automation for African businesses.'],
 'Services--Retention-Systems':['/services/retention-systems','Retention Systems | RetainLabs','WhatsApp, email and SMS follow-up that brings customers back.'],
 'Services--Website-Design-Fixes':['/services/website-design-fixes','Website Design & Fixes | RetainLabs','Website pages that turn visitors into customers.'],
 'Services--Email-Lifecycle-Setup':['/services/email-lifecycle-setup','Email & Lifecycle Setup | RetainLabs','Klaviyo, HubSpot and more: welcome, cart, post-purchase and win-back flows.'],
 'Services--14-Day-Reset':['/services/14-day-reset','14-Day Repeat-Buyer Reset | RetainLabs','A fixed-scope, fixed-price way to start winning repeat customers.'],
 'Team-Training':['/team-training','Team Training | RetainLabs','Hands-on training so your team follows up consistently.'],
 'Team-Training--Workshops-for-Teams':['/team-training/workshops-for-teams','Workshops for Teams | RetainLabs','Hands-on sessions with your real tools and customers.'],
 'Team-Training--Follow-Up-CRM-Habits':['/team-training/follow-up-crm-habits','Follow-Up & CRM Habits | RetainLabs','Set up a simple CRM and a follow-up routine your team keeps.'],
 'Team-Training--AI-Tools-for-Customer-Teams':['/team-training/ai-tools-for-customer-teams','AI Tools for Customer Teams | RetainLabs','Faster replies with human review.'],
 'Industries':['/industries','Industries | RetainLabs','Who we work with.'],
 'Industries--Ecommerce-Retail':['/industries/ecommerce-retail','Ecommerce & Retail | RetainLabs','Reorder reminders and post-delivery check-ins.'],
 'Industries--Clinics-Healthcare':['/industries/clinics-healthcare','Clinics & Healthcare | RetainLabs','Consent-based reminders and care check-ins.'],
 'Industries--Schools-Education':['/industries/schools-education','Schools & Education | RetainLabs','Admissions and parent follow-up.'],
 'Industries--SMEs-Startups':['/industries/smes-startups','SMEs & Startups | RetainLabs','Websites, follow-up and simple systems for small teams.'],
 'Our-Work':['/our-work','Our Work | RetainLabs','Case studies, email and website designs, and client reviews.'],
 'Pricing':['/pricing','Pricing | RetainLabs','Transparent starting prices in naira and USD.'],
 'Free-Tools':['/free-tools','Free Tools | RetainLabs','Calculators and checklists to find where customers drop off.'],
 'Leak-Check':['/leak-check','Follow-Up Leak Check | RetainLabs','A free 3-minute check to see where customers drop off.'],
 'Blog':['/blog','Blog | RetainLabs','Notes on growing a business, written from real work.'],
 'About':['/about','About | RetainLabs','Who we are and how we work.'],
 'Contact':['/contact','Contact | RetainLabs','Tell us what you need and get a free quote.'],
 'Thank-You':['/thank-you','Thank you | RetainLabs','We received your request.'],
 '404':['/404','Page not found | RetainLabs','Page not found.'],
};
const NAV=[["services","Services",true,'/services'],["training","Corporate Training",true,'/team-training'],["industries","Industries",true,'/industries'],["work","Our Work",true,'/our-work'],["tools","Resources",true,'/resources/guides'],["about","About",true,'/about'],["contact","Contact",false,'/contact']];
const MENUS={
services:[["All Services","See everything we do","/services"],["Retention Systems","WhatsApp, email and SMS follow-up","/services/retention-systems"],["Website Design & Fixes","Pages that turn visitors into customers","/services/website-design-fixes"],["Email & Lifecycle Setup","Klaviyo, HubSpot and more","/services/email-lifecycle-setup"],["Online Visibility & SEO","Google, Maps and a website that gets found","/services/online-visibility-pack"],["CRM, AI & Automation","CRM, SMS and AI-assisted workflows","/services/marketing-ai-automation"],["14-Day Repeat-Buyer Reset","A fixed-scope way to start","/services/14-day-reset"]],
training:[["Workshops for Teams","Hands-on sessions with your real tools","/team-training/workshops-for-teams"],["Follow-Up & CRM Habits","Routines your team keeps","/team-training/follow-up-crm-habits"],["AI Tools for Customer Teams","Faster replies, with human review","/team-training/ai-tools-for-customer-teams"],["Request a Training Outline","Tell us your team and goals","/contact#quote"]],
industries:[["All Industries","See who we work with","/industries"],["Ecommerce & Retail","Reorder reminders and check-ins","/industries/ecommerce-retail"],["Clinics & Healthcare","Consent-based reminders and care check-ins","/industries/clinics-healthcare"],["Schools & Education","Admissions and parent follow-up","/industries/schools-education"],["SMEs & Startups","Websites, follow-up and simple systems","/industries/smes-startups"]],
work:[["Case Studies","Results with numbers","/our-work"],["Design Portfolio","Emails and websites we have built","/our-work#portfolio"],["Client Reviews","Verified quotes with location","/our-work#reviews"]],
tools:[["Follow-Up Leak Check","Find where customers drop off","/leak-check"],["Email Revenue Calculator","Estimate what repeat orders could add","/free-tools#calculator"],["Playbooks & Guides","Free marketing and retention guides","/resources/guides"],["Free Tools","Calculator and assessments","/free-tools"],["Blog","Practical articles","/blog"],["Pricing","How pricing works","/pricing"]],
about:[["Our Story","Who we are and why","/about"],["Mission & Vision","Where we are headed","/about#mission"],["How We Work","Human-led, practical, measured, honest","/about#how"],["Meet the Founder","Dorcas Oni","/about#founder"]]};
const POST='what-to-do-after-black-friday';
const TEXT={'Services':'/services','Team Training':'/team-training','Industries':'/industries','Retention Systems':'/services/retention-systems','Website Design & Fixes':'/services/website-design-fixes','Email & Lifecycle Setup':'/services/email-lifecycle-setup','14-Day Reset':'/services/14-day-reset','Marketing & AI Automation':'/services/marketing-ai-automation','Workshops for Teams':'/team-training/workshops-for-teams','Follow-Up & CRM Habits':'/team-training/follow-up-crm-habits','AI Tools for Teams':'/team-training/ai-tools-for-customer-teams','Ecommerce & Retail':'/industries/ecommerce-retail','Clinics & Healthcare':'/industries/clinics-healthcare','Schools & Education':'/industries/schools-education','SMEs & Startups':'/industries/smes-startups','About':'/about','Case Studies':'/our-work','Blog':'/blog','Free Tools':'/free-tools','Contact':'/contact','Privacy Policy':'/privacy','Terms & Conditions':'/terms','Cookie Policy':'/cookies','Home':'/','Back to home':'/','See services':'/services','See our services':'/services','Read the blog':'/blog','Read the blog →':'/blog','See all free tools':'/free-tools','View all work':'/our-work','See all case studies':'/our-work','See Our Work':'/our-work','See our work':'/our-work','Start the check':'/leak-check','Take the free Leak Check (3 min)':'/leak-check','Read our story':'/about','See team training':'/team-training','Try the Calculator':'/free-tools#calculator','See pricing':'/pricing','See Pricing':'/pricing','Read the post':`/blog/${POST}`};
const PREFIX=[['Free toolWhere are you losing','/leak-check'],['Take the','/leak-check'],['Email Revenue Calculator','/free-tools#calculator'],['The DTC Retention Playbook','/blog'],['Email + SMS Orchestration','/blog'],['Follow-Up Leak Check','/leak-check'],['Strategy Retention over','/blog'],['Playbook The five flows','/blog'],['Case note Why your welcome','/blog'],['Industries','/industries'],['Services','/services'],['Team Training','/team-training']];
const FILEROUTE=Object.fromEntries(Object.entries(PAGES).map(([k,v])=>[k+'.dc.html',v[0]]));
function navHtml(cur){
  let h='<nav aria-label="Main" id="mainnav" class="mainnav" style="position:relative;display:flex;flex-wrap:wrap;gap:2px;padding:6px;background:rgba(255,255,255,.88);border:1px solid #E3E9DC;border-radius:999px;box-shadow:0 6px 24px rgba(2,41,46,.06)">';
  for(const [k,l,hm,href] of NAV){
    const on=cur===href||(href!=='/'&&cur.startsWith(href+'/'));
    const st=`display:flex;align-items:center;gap:6px;padding:10px 9px;border:0;border-radius:999px;font-size:14.5px;font-weight:${on?600:500};cursor:pointer;background:${on?'#EAF5C9':'transparent'};color:#02292E`;
    if(!hm){h+=`<a href="${href}" style="${st}">${l}</a>`;continue;}
    h+=`<div class="dd" data-dd="${k}" style="position:relative;display:flex"><button type="button" class="dd-btn" data-href="${href}" aria-expanded="false" style="${st}">${l}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg></button>`;
    h+=`<div class="dd-panel" hidden style="position:absolute;top:calc(100% + 12px);left:0;width:min(600px,88vw);background:#fff;border:1px solid #E3E9DC;border-radius:22px;padding:10px;box-shadow:0 24px 60px rgba(2,41,46,.14);display:flex;flex-wrap:wrap;gap:4px;z-index:60">`;
    for(const [t,d,u] of MENUS[k])h+=`<a href="${u}" class="dd-item" style="flex:1 1 250px;padding:14px 16px;border-radius:14px;display:flex;flex-direction:column;gap:3px"><span style="font-weight:600;font-size:15px">${t.replace(/&/g,'&amp;')}</span><span style="font-size:13px;color:#4A6063">${d}</span></a>`;
    h+='</div></div>';
  }
  return h+'</nav><button type="button" class="nav-toggle" aria-label="Menu" aria-controls="mainnav" aria-expanded="false"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#02292E" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>';
}
const FAQ_ANS={
 'Do you travel?':'We work mostly online. For on-site sessions we agree location and travel costs in the quote before anything is booked.',
 'Can you train in Yoruba or Pidgin?':'Yes. We can run the session in English, Yoruba or Pidgin, whichever your team is most comfortable with. Tell us when you request the outline.',
 'Do you give certificates?':'Yes. Everyone who completes a workshop receives a certificate of participation.',
 'Is it safe for customer data?':'Safe use is part of the training. We set simple rules on what never goes into public AI tools, and your team practises with example data, not real customer records.',

 'Will customers get spammed?':'No. We only message people who have bought from you or asked to hear from you, we agree a sensible frequency with you, and every email has an easy way to unsubscribe.',
 'Who replies to customers?':'Replies come to you and your team. We set up the routing and templates so they are easy to answer, and train your team if you want help.',
 'How soon will I see results?':'Setup takes a few days to a few weeks, depending on scope. Results depend on your customers and volume, so we agree what to measure at the start and report on it.',
 'Can I edit the site myself afterwards?':'Yes. We build on platforms you can manage and show you how to update pages, text and images before we hand over.',
 'Do you work on my existing platform?':'In most cases yes. We work with what you already have, and tell you honestly if a change of platform would serve you better.',
 'How long does it take?':'It depends on the scope in your quote. The pricing page shows typical timelines for each service.',
 'Can you fix my existing account?':'Yes. We start with an audit of your current setup, fix what is broken and build only what is missing.',
 'Do you write the emails too?':'Yes. We write and design the emails, and you approve everything before it goes live.',
 'Can my team manage it afterwards?':'Yes. We document the setup and walk your team through it. You can also keep us on a monthly plan.',
 'Is the price really fixed?':'Yes. The price in your written proposal is fixed for the agreed scope. If you ask for more, we quote the extra before doing it.',
 'Can I continue after the Reset?':'Yes. Many clients move to a monthly plan afterwards, but there is no obligation.',
 'What results can I expect?':'We cannot promise a number, because results depend on your customers and volume. We agree what to measure at the start and show you the numbers at the end.',
 'Is a website required?':'No. WhatsApp and a simple customer list are enough to start. A website helps, and we can build or fix one if you need it.',
 'Which platforms do you use?':'We work with Shopify, WooCommerce, WordPress and other platforms, and with email tools such as Klaviyo, Mailchimp and HubSpot, plus WhatsApp Business.',
 'How soon will I see repeat orders?':'It depends on how often your customers normally buy. We set up the first follow-up quickly and review the early numbers with you.',
 'Is this compliant with Nigerian data law?':'We build around consent and privacy: we only message people who agreed, keep messages free of sensitive details and give people a way to opt out. For legal advice on your own situation, please speak to a qualified lawyer.',
 'Can patients opt out?':'Yes. Every message includes a clear way to stop receiving reminders, and we respect it straight away.',
 'Who answers replies?':'Your front desk or team answers. We set up simple scripts and a routine so replies are handled quickly and politely.',
 'Can you work with our school software?':'Usually yes. We work with what you already use, such as WhatsApp, email and spreadsheets, and tell you honestly if something does not fit.',
 'Can we send fee reminders?':'Yes, with a polite, consistent tone and a clear way for parents to reply or ask questions.',
 'How long does setup take?':'Most school setups take two to four weeks, depending on how many messages and lists are involved.',
 'Do you build the website too?':'Yes. We design and fix business websites as well as the follow-up systems around them.',
 'Do you work with startups on a tight budget?':'Yes. Start-ups can ask for a reduced scope or a payment plan, and we start with the changes most likely to bring customers back.',
 'Can I pay in stages?':'Yes. Larger projects are billed in milestones, with a deposit to start.',
 'Do you recommend one AI tool?':'No single tool fits every team. We use what you already have where we can, and recommend a tool only when it clearly fits your channels and budget.',
 'Is this only for tech-savvy teams?':'No. Sessions start from where your team is today. If your team can use WhatsApp and a spreadsheet, they can learn this.',
 'Will AI replace our staff?':'No. The goal is faster, better replies with people in charge. Every message is reviewed by a person before it is sent.',
 'How long until it sticks?':'Most teams settle into the routine within the first month. That is why we include a 30-day check.',
 'Can you train managers separately?':'Yes. We can run a short session for managers on reading the weekly report and keeping the routine alive.',
 'Do you migrate our existing data?':'We help you import customer lists from sheets and chats into the tool you choose. We will tell you upfront if your data needs cleaning first.',
 'Do we need to buy software?':'Not necessarily. A well-built sheet works for many teams.',
 'How many people can attend?':'Up to 20 per session for best results.',
};
function post(html,file,cur){
  const $=cheerio.load(`<div id=r>${html}</div>`,{xml:false},false);
  // nav
  html=html.replace(/<nav aria-label="Main"[\s\S]*?<\/nav>/,navHtml(cur));
  // anchors
  const $2=cheerio.load(`<div id=r>${html}</div>`,{xml:false},false);
  const miss=[];
  $2('a').each((_,a)=>{
    const $a=$2(a);let h=$a.attr('href')||'';const t=$a.text().replace(/\s+/g,' ').trim();
    if(FILEROUTE[h]){$a.attr('href',FILEROUTE[h]);return;}
    if(h==='#quote'){ if(!['/','/contact'].includes(cur))$a.attr('href','/contact#quote'); return;}
    if(h==='#pricing'){$a.attr('href','/pricing');return;}
    if(h==='#work'){$a.attr('href','/our-work');return;}
    if(h==='#training'){$a.attr('href','/team-training');return;}
    if(h==='#top'){
      if(!t){$a.attr('href','/');return;}
      if(TEXT[t]){$a.attr('href',TEXT[t]);return;}
      for(const [p,u] of PREFIX){if(t.startsWith(p)){$a.attr('href',u);return;}}
      // in-page TOC links on post template
      if(file==='Blog--Post-Template'||t==='Subscribe'||t==='Send my request'){return;}
      if(file==='Blog'||file==='Blog--Mobile'){return;}
      miss.push(t.slice(0,50));
    }
    if(/^https?:/.test(h)){$a.attr('target','_blank');$a.attr('rel','noopener');}
  });
  if(miss.length)console.log('  unmapped:',file,[...new Set(miss)].join(' | '));
  html=$2('#r').html();
  // newsletter input
  html=html.replace(/<div style="flex:1 1 220px;border:1px solid #E3E9DC;background:#fff;border-radius:999px;padding:15px 20px;font-size:15px;color:#4A6063">you@company.com<\/div>/g,'<input type="email" name="email" required placeholder="you@company.com" aria-label="Email address" class="nl-email" style="flex:1 1 220px;border:1px solid #E3E9DC;background:#fff;border-radius:999px;padding:15px 20px;font-size:15px;color:#02292E;min-width:0">');
  html=html.replace(/<a href="#top" class="btn"([^>]*)>Subscribe<\/a>/g,'<a href="#" data-nl class="btn"$1>Subscribe</a>');
  html=html.replace(/<a href="#top"([^>]*)>Send my request<\/a>/g,'<a href="#" data-submit$1>Send my request</a>');
  html=html.replace(/<a href="#quote" class="btn"([^>]*)>Get my free quote/g,'<a href="#" data-submit class="btn"$1>Get my free quote');
  return html;
}
function postBlog(html){
  const $=cheerio.load(`<div id=r>${html}</div>`,{xml:false},false);
  const TITLES=['Retention over acquisition','The five flows every DTC','Why your welcome flow','Turn your Instagram','Retarget website','Why open rates','The quiet return','The DTC Retention Playbook','The 5 Core Retention','Email + SMS Orchestration','Segmentation That'];
  $('a').each((_,a)=>{const $a=$(a);const t=$a.text();
    if(TITLES.some(x=>t.includes(x))){
      $a.removeAttr('href');
      let inner=$a.html();
      inner=inner.replace(/(margin-top:auto;font-size:13px;color:#4A6063">)[^<]*(<\/div>)/,'$1Coming soon$2').replace(/Read the guide →/g,'Coming soon');
      $a.replaceWith(`<div style="${$a.attr('style')}">${inner}</div>`);
    }});
  let h=$('#r').html();
  // featured -> the real post
  h=h.replace('Retention over acquisition: how to shift the P&amp;L','What to do after Black Friday: a 14-day customer follow-up plan')
     .replace('Why acquisition should not carry the whole growth target, and how to rebalance without dropping ads.','A simple, day-by-day plan to keep the customers you just won, using tools you already have.')
     .replace('Jun 2026 · 10 min read','1 Dec 2026 · 10 min read').replace('Featured · Strategy','Featured · Playbook');
  return h;
}
export function build(){
  fs.rmSync('src/fragments',{recursive:true,force:true});fs.mkdirSync('src/fragments',{recursive:true});
  { let {html}=renderPage('Blog--Post-Template.dc.html',{}); html=post(html,'Blog--Post-Template','/blog/x').replace(/<article[\s\S]*?<\/article>/,'@@ARTICLE@@').replace(/src="\.\/img\//g,'src="/img/').replace(/src="logo-(dark|light)\.png"/g,'src="/logo-$1.png"');
    fs.writeFileSync('src/fragments/_post.html',html); }
  { let {html}=renderPage('Thank-You.dc.html',{}); html=post(html,'Thank-You','/thank-you').replace(/src="\.\/img\//g,'src="/img/').replace(/src="logo-(dark|light)\.png"/g,'src="/logo-$1.png"');
    const a=html.indexOf('<section'), f=html.indexOf('<footer');
    fs.writeFileSync('src/fragments/_shell_top.html',html.slice(0,a)); fs.writeFileSync('src/fragments/_shell_bottom.html',html.slice(f)); }
  for(const [file,[route,title,desc]] of Object.entries(PAGES)){
    let {html,style}=renderPage(file+'.dc.html',{});
    // FAQ: all answers open in DOM; JS shows the active one
    html=post(html,file,route);
    if(file==='Blog')html=postBlog(html);
    // inject static-FAQ answers
    html=html.replace(/(<div style="[^"]*">)<div style="display:flex;justify-content:space-between;gap:16px;font-weight:600"><span>([^<]+)<\/span><span style="color:#4F7A00">\+<\/span><\/div>(<\/div>)/g,(m,open,q,close)=>{
      const a=FAQ_ANS[q]; if(!a){console.log('  no FAQ answer:',file,q);return m;}
      return `${open.replace('<div ','<div data-faq ')}<div class="faq-q" style="display:flex;justify-content:space-between;gap:16px;font-weight:600;cursor:pointer"><span>${q}</span><span class="faq-i" style="color:#4F7A00">+</span></div><div class="faq-a" hidden style="margin-top:8px;font-size:15px;line-height:1.6;color:#4A6063;font-weight:400">${a}</div>${close}`;});
    if(file==='Leak-Check'){
      html=html.replace(/href="\/leak-check"([^>]*>)(Start the check|Take the free Leak Check \(3 min\))/g,'href="#quiz"$1$2');
      const hi=html.indexOf('<div id="how"></div>'); const si=html.lastIndexOf('<section',hi);
      html=html.slice(0,si)+'<!--QUIZ-->'+html.slice(si);
    }
    fs.writeFileSync(`src/fragments/${file}.html`,html);
    fs.writeFileSync(`src/fragments/${file}.css`,style);
    const name=route==='/'?'index':route.slice(1);
    const dir=name.includes('/')?name.split('/').slice(0,-1).join('/'):'';
    const out=`src/pages/${name}.astro`;
    fs.mkdirSync(`src/pages/${dir}`,{recursive:true});
    if(fs.existsSync(out)&&fs.readFileSync(out,'utf8').includes('//@hand')) continue;
    const depth=name.split('/').length-1;const rel='../'.repeat(depth);
    if(file==='Leak-Check'){
      fs.writeFileSync(out,`---\nimport Base from '${rel}../layouts/Base.astro';\nimport LeakQuiz from '${rel}../components/LeakQuiz.astro';\nimport html from '${rel}../fragments/${file}.html?raw';\nconst [a,b]=html.split('<!--QUIZ-->');\n---\n<Base title=${JSON.stringify(title)} description=${JSON.stringify(desc)} path=${JSON.stringify(route)}><Fragment set:html={a} /><LeakQuiz /><Fragment set:html={b} /></Base>\n`); continue;
    }
    fs.writeFileSync(out,`---\nimport Base from '${rel}../layouts/Base.astro';\nimport html from '${rel}../fragments/${file}.html?raw';\n---\n<Base title=${JSON.stringify(title)} description=${JSON.stringify(desc)} path=${JSON.stringify(route)}><Fragment set:html={html} /></Base>\n`);
  }
}
if(process.argv[1].endsWith('build.mjs'))build();
