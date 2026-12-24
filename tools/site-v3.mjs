// Sitewide post-pass (v3): related reading per page, platform lists, wording, industry pages focus on help not price.
const INK='#02292E',MUT='#4A6063',BRD='#E3E9DC',DK='#4F7A00',LIME='#AEDC31';
const em=t=>`<em style="font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:1.12em;color:${DK}">${t}</em>`;
const G={
 dtc:['shop','24 min read','The DTC Retention Playbook','The framework we use to build retention systems, with a 90-day roadmap.','/resources/guides/dtc-retention-playbook'],
 flows:['shop-1','22 min read','The 5 Core Retention Flows','Post-purchase, activation, replenishment, VIP and win-back, step by step.','/resources/guides/retention-flows'],
 orch:['ind-phone','18 min read','Email + SMS: The Orchestration Playbook','How to run email and SMS as one connected system.','/resources/guides/email-sms-orchestration'],
 webcheck:['glasses2','9 min read','The Small-Business Website Conversion Checklist','Twelve checks that show why visitors leave without enquiring or buying.','/resources/guides/website-conversion-checklist'],
 webcopy:['shop-5','8 min read','Website Copy That Gets Enquiries','A simple structure for your home, service and contact pages.','/resources/guides/website-copy-that-gets-enquiries'],
 ai:['ind-phone','10 min read','AI Automation for Customer Follow-Up','Where AI and automation help, and where a person should stay in charge.','/resources/guides/ai-automation-for-follow-up'],
};
const card=([img,min,t,d,h])=>`<a href="${h}" class="lift" style="background:#fff;border:1px solid ${BRD};border-radius:28px;overflow:hidden;display:flex;flex-direction:column;box-sizing:border-box"><div style="height:180px;background:#EAF5C9;overflow:hidden"><img src="/img/${img}.jpg" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block"></div><div style="padding:24px 26px 28px;display:flex;flex-direction:column;gap:10px;flex:1"><div style="font-size:13px;font-weight:600;color:${DK}">Guide · ${min}</div><div style="font-weight:700;font-size:20px;line-height:1.25">${t}</div><div style="font-size:15px;line-height:1.6;color:${MUT}">${d}</div><div style="margin-top:auto;padding-top:8px;font-size:14px;font-weight:600;color:${DK}">Read the guide →</div></div></a>`;
const relatedSection=keys=>`<section class="rv" style="max-width:1240px;margin:0 auto;padding:40px 24px;box-sizing:border-box"><h2 style="margin:0 0 36px;font-size:40px;line-height:1.06;letter-spacing:-0.03em;text-align:center">Related ${em('reading')}</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px">${keys.map(k=>card(G[k])).join('')}</div><div style="text-align:center;margin-top:32px"><a href="/resources/guides" style="font-weight:600;font-size:15px;color:${INK};border-bottom:2px solid ${LIME};padding-bottom:3px">Browse all guides</a></div></section>`;
const REL={
 'Services--Retention-Systems':['flows','orch','dtc'],
 'Services--Email-Lifecycle-Setup':['flows','orch','dtc'],
 'Services--14-Day-Reset':['dtc','flows','orch'],
 'Services--Website-Design-Fixes':['webcheck','webcopy','dtc'],
 'Team-Training--AI-Tools-for-Customer-Teams':['ai','orch','flows'],
 'Team-Training--Follow-Up-CRM-Habits':['flows','ai','orch'],
 'Team-Training--Workshops-for-Teams':['dtc','ai','flows'],
};
export const relatedFor=name=>REL[name];
export {relatedSection};

const pillCss='border:1px solid #E3E9DC;background:#F8FAF4;border-radius:999px;padding:9px 16px;font-size:14px;font-weight:600';
const NOTE='<div style="flex:1 1 100%;font-size:14.5px;line-height:1.6;color:#4A6063">Already use something else? We also build in GoHighLevel, MailerLite, Keap, ConvertKit, Drip and many more. If it is not listed, ask: we work with the tools you already have.</div>';
export function platforms($,name,txt){
  $('#r section').each((_,s)=>{
    const t=txt($,s);
    if(/^(Platforms we work with|Channels and tools we use|Platforms we build with)/.test(t)&&$(s).children().length===1){
      const box=$(s).children().first(); const pills=box.children().last();
      const have=new Set(pills.find('span').map((_,x)=>txt($,x)).get());
      const add=/build with/.test(t)?['Squarespace','and more']:/Channels/.test(t)?['GoHighLevel','Brevo','and more']:['GoHighLevel','MailerLite','Keap','and more'];
      for(const a of add){ if(!have.has(a)) pills.append(`<span style="${pillCss}">${a}</span>`); }
      if(!box.find('.plat-note').length) box.append(NOTE.replace('<div ','<div class="plat-note" '));
    }
  });
}

/* ---------- industry pages: focus on how we help, not price ---------- */
const OUT={
 'Industries--Clinics-Healthcare':{who:'clinics',list:[
  ['No-shows','Patients forget, so we set up consent-based WhatsApp and SMS reminders with an easy way to confirm or reschedule.'],
  ['Silent patients after a visit','A short check-in after each visit shows you care and catches problems early, without sensitive details in messages.'],
  ['Few reviews','We ask happy patients for a review in an ethical way, and send unhappy feedback to you privately first.'],
  ['A busy front desk','Reply templates, routing and a simple routine mean questions get answered quickly and nothing is missed.'],
  ['A website that is hard to book from','A clear, mobile-first site with services, doctors and online booking turns visitors into appointments.']],
  notice:['More booked patients actually arrive','Your front desk spends less time chasing and more time helping','Patients hear from you after a visit','More honest reviews on Google and social','A monthly report on attendance and feedback']},
 'Industries--Ecommerce-Retail':{who:'stores',list:[
  ['One-time buyers','A thank-you, a check-in and a reorder reminder timed to how your product is used bring customers back.'],
  ['Abandoned carts and quiet WhatsApp chats','Follow-up that picks up the conversation where the customer left it.'],
  ['Discount dependence','Campaigns built around value, not constant sales, so customers do not wait for a promo.'],
  ['Slow replies','Templates and routing so every enquiry gets a clear next step quickly.'],
  ['A site that loses buyers','Product, cart and checkout pages fixed for the places customers drop off.']],
  notice:['More customers placing a second order','Fewer carts lost without a follow-up','Customers hear from you at the right moment','Less time spent on manual chasing','A monthly report on repeat orders']},
 'Industries--Schools-Education':{who:'schools',list:[
  ['Admission enquiries that go cold','Quick replies and a clear follow-up path from first enquiry to registration.'],
  ['Parents who feel out of the loop','Regular, consent-based updates on term dates, events and fees, in one tidy channel.'],
  ['Overloaded admin staff','Reply templates and routing so common questions are answered fast and consistently.'],
  ['Late fee reminders','Polite, timely reminders instead of awkward manual chasing.'],
  ['A website that does not convert','Clear pages for programmes, fees and admissions, with an enquiry form that works.']],
  notice:['More admission enquiries turned into registrations','Parents who feel informed and valued','Admin staff with less repetitive typing','Fewer missed enquiries','A monthly report on enquiries and replies']},
 'Industries--SMEs-Startups':{who:'small businesses',list:[
  ['Slow replies','Templates and automatic acknowledgements so every enquiry gets a quick first response.'],
  ['Customers who buy once','Simple follow-up that thanks, checks in and invites repeat business.'],
  ['A website that does not bring enquiries','A professional site with a clear next step on every page.'],
  ['Scattered tools','One simple CRM view of who asked, who replied and who is ready to buy.'],
  ['Too little time','We build the system, train your team and hand over a routine they can keep running.']],
  notice:['Faster replies and fewer lost enquiries','Repeat customers coming back','A website that works for you','A simple view of your pipeline','A system your team can run without us']},
};
export function industry($,name,txt){
  const o=OUT[name]; if(!o) return;
  const secs=()=>$('#r section').toArray();
  const by=t=>$(secs().find(s=>txt($,s).startsWith(t)));
  // strip prices from service cards
  $('#r section').each((_,s)=>{ if(/^Pricing/.test(txt($,s))) return; $(s).find('div').each((_,d)=>{ if($(d).children().length===0&&/^(From ₦|Price on request)/.test(txt($,d))) $(d).remove(); }); });
  // problems + how we fix them
  const holds=by('What holds'); 
  if(holds.length){
    const rows=o.list.map(([p,f],i)=>`<div style="display:flex;flex-wrap:wrap;gap:20px 40px;padding:28px 0;${i?`border-top:1px solid ${BRD};`:''}"><div style="flex:1 1 260px;display:flex;gap:16px;align-items:flex-start"><span style="flex:0 0 34px;height:34px;border-radius:50%;background:#FDECEC;color:#B4423A;display:flex;align-items:center;justify-content:center;font-weight:700">!</span><div style="font-weight:700;font-size:19px;line-height:1.3;padding-top:4px">${p}</div></div><div style="flex:2 1 400px;display:flex;gap:16px;align-items:flex-start"><span style="flex:0 0 34px;height:34px;border-radius:50%;background:#EAF5C9;color:${DK};display:flex;align-items:center;justify-content:center;font-weight:700">✓</span><div style="font-size:16.5px;line-height:1.65;color:${MUT};padding-top:3px">${f}</div></div></div>`).join('');
    holds.html(`<div style="max-width:760px;margin-bottom:24px;display:flex;flex-direction:column;gap:14px"><h2 style="margin:0;font-size:44px;line-height:1.06;letter-spacing:-0.03em">What holds ${o.who} back, and ${em('how we help')}</h2><p style="margin:0;font-size:18px;line-height:1.65;color:${MUT}">Every project starts with a free teardown of how customers reach you today. Then we fix the gaps that cost you the most.</p></div><div style="background:#fff;border:1px solid ${BRD};border-radius:32px;padding:8px 40px">${rows}</div>`);
    holds.attr('id','help');
  }
  // pricing -> what you will notice
  const pr=by('Pricing');
  if(pr.length){
    pr.html(`<div style="background:${INK};color:#fff;border-radius:36px;padding:56px 48px;display:flex;flex-wrap:wrap;gap:40px 56px;align-items:center"><div style="flex:1 1 380px;display:flex;flex-direction:column;gap:18px"><h2 style="margin:0;font-size:42px;line-height:1.08;letter-spacing:-0.03em">What you will ${em('notice')}</h2><p style="margin:0;font-size:17px;line-height:1.7;color:#C9D6D3">We agree what to measure at the start and report on it every month, so you can see what is working. Pricing is quoted after a short free call, based on what you actually need.</p><div style="margin-top:6px"><a href="/contact#quote" class="btn" style="display:inline-flex;align-items:center;gap:12px;background:${LIME};color:${INK};padding:16px 22px 16px 28px;border-radius:999px;font-weight:700;font-size:16px">Get a free quote</a></div></div><div style="flex:1 1 380px;display:flex;flex-direction:column;gap:16px">${o.notice.map(n=>`<div style="display:flex;gap:14px;align-items:flex-start;font-size:17px;line-height:1.5"><span style="flex:0 0 26px;height:26px;border-radius:50%;background:${LIME};color:${INK};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px">✓</span>${n}</div>`).join('')}</div></div>`);
  }
  // hero secondary button: See Pricing -> How we help
  $('#r a').each((_,a)=>{ if(/^See Pricing$/i.test(txt($,a))){ $(a).attr('href','#help').text('How we help'); } });
  // results intro
  $('#r p').each((_,p)=>{ if(/^Real results from ecommerce clients/.test(txt($,p))) $(p).text(`Results from our ecommerce and education clients. We will share ${o.who==='stores'?'more':o.who} results here as they come in.`); });
}

export function wording($){
  $('#r *').contents().each((_,n)=>{ if(n.type==='text'){ let d=n.data;
    d=d.replace('Setup takes a few weeks depending on scope.','Setup takes a few days to a few weeks, depending on scope.')
       .replace('No. We start with the one your customers use most and add others later.','No. The three channels are WhatsApp, email and SMS. We start with the one your customers use most and add the others later, only if they help.')
       ;
    n.data=d; } });
}

const GL2={'The 5 Core Retention Flows':'/resources/guides/retention-flows','Email + SMS Orchestration Playbook':'/resources/guides/email-sms-orchestration','The DTC Retention Playbook':'/resources/guides/dtc-retention-playbook'};
export function guideCards($,txt){
  $('#r *').filter((_,e)=>$(e).children().length===0&&/^Use it free →$/.test(txt($,e))).each((_,e)=>{
    let card=$(e).parent(); while(card.length&&!/border-radius:2[0-9]px/.test(card.attr('style')||'')) card=card.parent();
    if(!card.length) return; const t=txt($,card);
    const k=Object.keys(GL2).find(k=>t.includes(k));
    if(k){ if(card.get(0).tagName==='a') card.attr('href',GL2[k]); else { const st=card.attr('style')||''; card.replaceWith(`<a href="${GL2[k]}" class="lift" style="${st}">${card.html()}</a>`); } $(e).text('Read the guide →'); }
    else if(/Segmentation/.test(t)){ $(e).text('Coming soon'); if(card.get(0).tagName==='a'){ const st=card.attr('style')||''; card.replaceWith(`<div style="${st}">${card.html()}</div>`); } }
  });
}

export function chrome($,txt){
  $('#r a').each((_,a)=>{ const st=$(a).attr('style')||''; if(/padding:12px 14px 12px 22px/.test(st)&&/^Get a Free Quote$/.test(txt($,a))) { $(a).contents().first().replaceWith('Discuss a project'); $(a).attr('href','/contact'); } });
  $('#r a').filter((_,a)=>/^Free toolWhere are you losing/.test(txt($,a))).remove();
  $('#r *').filter((_,e)=>$(e).children().length===0).each((_,e)=>{ const t=txt($,e);
    if(t==='Websites, marketing and automation that grow African businesses through conversations.') $(e).text('Better systems. Smarter teams. Growing businesses.');
    if(t==='Team Training') $(e).text('Corporate Training'); });
  $('#r a[href="/services/14-day-reset"]').filter((_,a)=>txt($,a)==='14-Day Reset').each((_,a)=>{
    if($(a).next().length&&/visibility/i.test(txt($,$(a).next()))) return;
    const c1=$(a).clone().attr('href','/services/online-visibility-pack').text('Online Visibility & SEO'); const c2=$(a).clone().attr('href','/services/marketing-ai-automation').text('CRM, AI & Automation'); $(a).after(c2).after(c1); });
}

// ---- v5: final website copy (contact form, footer, free tools, our work)
const EMS='font-family:\'Instrument Serif\',Georgia,serif;font-weight:400;font-size:1.12em;color:#4F7A00';
export function trainingFields($,root,style){
  if(root.find('#tr-fields').length) return;
  const ph=['Who will attend?','Approximate group size','Topic','Preferred dates','Online, on-site or undecided?','Town or city for on-site delivery'];
  const html=`<div id="tr-fields" hidden style="display:none;flex-direction:column;gap:12px"><div style="font-weight:700;font-size:15px">Planning a workshop?</div><div style="display:flex;flex-wrap:wrap;gap:12px">${ph.map(p=>`<input placeholder="${p}" style="${style};flex:1 1 220px">`).join('')}</div></div>`;
  return html;
}
export function v5pages($,name,txt){
  if(name==='Contact'){
    const q=$('#quote');
    q.find('h1').html(`What would you like to <em style="${EMS}">improve?</em>`);
    q.find('h1').next('p').text('Tell us what you’re trying to achieve, even if you don’t know which service to choose. We’ll review your request and suggest the next step.');
    q.find('label').each((_,l)=>{ const t=txt($,l); if(/^Business name/.test(t)) $(l).contents().first().replaceWith('Organisation'); if(/^Email/.test(t)&&!/WhatsApp/.test(t)) $(l).contents().first().replaceWith('Email'); if(/^What would you like to improve/.test(t)) $(l).contents().first().replaceWith('What’s happening now, and what would you like to change?'); });
    q.find('div').filter((_,d)=>txt($,d)==='What do you need?'&&$(d).children().length===0).text('What do you need? Select all that apply.');
    const chipHost=q.find('span').filter((_,s)=>/^Retention system$/.test(txt($,s))).parent();
    const sp=chipHost.children().first(); const st=sp.attr('style')||'';
    const labs=['Website','Online visibility','Email & retention','WhatsApp & SMS','CRM','AI & automation','Consulting','Corporate training','I’m unsure'];
    chipHost.empty(); labs.forEach(l=>chipHost.append(`<button type="button" style="${st};cursor:pointer;font-family:inherit">${l}</button>`));
    const inp=q.find('input').first(); const istyle=inp.attr('style')||'';
    const tf=trainingFields($,q,istyle); if(tf) chipHost.parent().after(tf);
    q.find('a[data-submit]').contents().first().replaceWith('Send my enquiry');
    q.find('div').filter((_,d)=>$(d).children().length===0&&/^We reply within 1 working day/.test(txt($,d))).text('Please leave out customer records, passwords and confidential documents. We’ll use your details to respond to your request. Read our Privacy Policy.');
    q.find('.fl div').filter((_,d)=>/^Always open/.test(txt($,d))).remove();
    q.find('div').filter((_,d)=>$(d).children().length===0&&/^Prefer to chat/.test(txt($,d))).text('Prefer a conversation?');
    q.find('span').filter((_,s)=>/We read your request the same day/.test(txt($,s))).text('We review your request and the details you share');
    q.find('span').filter((_,s)=>/Free teardown/.test(txt($,s))).text('We may ask a few questions about how you handle enquiries today');
    q.find('span').filter((_,s)=>/clear quote and plan within 3 days/.test(txt($,s))).text('You get a written estimate before any work begins');
    $('#r div').filter((_,d)=>$(d).children().length===0&&/^Is the quote really free/.test(txt($,d))).text('Do you give written quotes?').next().text('Yes. We confirm deliverables, timeline and total cost in writing before work begins.');
  }
  if(name==='Main'){
    const q=$('#quote'); const tf=trainingFields($,q,q.find('input').first().attr('style')||''); if(tf) q.find('textarea').first().closest('div').after(tf);
  }
  if(name==='Free-Tools'){
    $('#r section').each((_,s)=>{ const t=txt($,s); if(/^Find resources for/.test(t)) $(s).remove(); });
    $('#r *').filter((_,e)=>$(e).children().length===0).each((_,e)=>{ const t=txt($,e);
      const m={'Email revenue calculator':'Repeat order calculator','Subscribers':'Eligible past buyers','Repeat rate':'Expected repeat purchase rate','Estimated extra revenue / month':'Estimated sales from one repeat order per returning buyer','Monthly customers':'Eligible past buyers','Customers who buy again (%)':'Expected repeat purchase rate (%)','Email Revenue Calculator · Live':'Repeat order calculator · Live','Estimate your monthly email revenue and see your revenue gap.':'Estimate sales from one repeat order per returning buyer. This is gross sales, not revenue attributable to email.','Enter three numbers. We will estimate the extra monthly revenue.':'Enter three numbers. Example: 100 of 500 past buyers each place one ₦25,000 order, so estimated sales are ₦2,500,000. This excludes costs and returns.','Find the leaks ':'Find the leaks ','Quick calculators and checklists you can use today to see what repeat customers could be worth.':'Quick tools you can use today to see where enquiries get lost and what repeat orders could be worth.'}; if(m[t]) $(e).text(m[t]); });
    const tr={'Monthly customers':'Eligible past buyers','Customers who buy again (%)':'Expected repeat purchase rate (%)','No spam, just the files you ask for':'No sign-up needed','Repeat rate':'Expected repeat purchase rate'};
    $('#r *').contents().filter((_,n)=>n.type==='text').each((_,n)=>{ const t=n.data.trim(); if(tr[t]) n.data=tr[t]; });
    $('#r a').filter((_,a)=>/^Try the Calculator$/.test(txt($,a))).contents().first().replaceWith('Try the calculator');
    $('#r div').filter((_,d)=>/^PLAYBOOK/.test(txt($,d))&&/Download/.test(txt($,d))&&$(d).find('div').length<20).each((_,d)=>{ if($(d).closest('a,div').length) $(d).remove(); });
  }
  if(name==='Our-Work'){
    $('#r h1').first().html(`See what changed <em style="${EMS}">for our clients</em>`);
    $('#r h1').first().parent().find('p').first().text('Explore the problem behind each project, the work we did and the results the client tracked. Client work includes an abandoned checkout sequence for Odevie Genève.');
    $('#r a').filter((_,a)=>/^Get a Free Quote$/.test(txt($,a))).contents().first().replaceWith('Discuss a similar project');
    $('#r a').filter((_,a)=>/^Discuss a similar project$/.test(txt($,a))).attr('href','/contact#quote');
  }
  // footer links
  const fmap={'Website Design & Fixes':'Websites','Email & Lifecycle Setup':'Email Marketing','14-Day Reset':'14-Day Follow-Up Reset','Workshops for Teams':'Team Workshops','Follow-Up & CRM Habits':'Sales & CRM','AI Tools for Teams':'AI at Work','Ecommerce & Retail':'E-commerce & Retail','Clinics & Healthcare':'Clinics & Healthcare','Case Studies':'Our Work'};
  $('#r footer a').each((_,a)=>{ const t=txt($,a); if(fmap[t]) $(a).text(fmap[t]); });
  $('#r footer a[href="/contact"]').each((_,a)=>{ if(!$(a).parent().find('a[href="/pricing"]').length){ $(a).before('<a href="/pricing" style="'+($(a).attr('style')||'')+'">Pricing</a><a href="/resources" style="'+($(a).attr('style')||'')+'">Resources</a>'); } });
  $('#r footer a[href="/industries/smes-startups"]').each((_,a)=>{ if(!$(a).parent().find('a[href="/industries"]').length) $(a).after('<a href="/industries" style="'+($(a).attr('style')||'')+'">All 9 industries</a>'); });
}
