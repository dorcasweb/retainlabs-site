import { sec, head, card, grid, dark, checks, faqSec, ctaBand, hero, btn, em, split, MUT, INK, LIME, DK, BRD } from './page-kit.mjs';

// *text* -> serif italic accent
const fmt = (t) => String(t).replace(/\*([^*]+)\*/g, (_, x) => em(x));
const arrowLink = (t, h) => `<a href="${h}" style="margin-top:auto;padding-top:6px;font-weight:600;font-size:15px;color:${DK}">${t} →</a>`;
const tile = ([t, d, h, l]) => card(fmt(t), d, h ? arrowLink(l || 'Learn more', h) : '');

const GUIDES = {
  'online-visibility-checklist': ['Online visibility checklist', 'Check whether customers can find accurate contact information and reach the right person.'],
  'website-conversion-checklist': ['Website conversion checklist', 'Test the path from a first visit to a successful enquiry.'],
  'website-copy-that-gets-enquiries': ['Website copy that gets enquiries', 'Rewrite your opening paragraph around one customer decision.'],
  'ai-automation-for-follow-up': ['AI for follow-up', 'Draft a useful reply without inventing promises.'],
  'retention-flows': ['Five retention flows', 'Decide which automated messages your customers need first.'],
  'email-sms-orchestration': ['Coordinating email and SMS', 'Prevent duplicate messages when several campaigns run together.'],
  'dtc-retention-playbook': ['The repeat purchase playbook', 'Compare first-time buyers, choose a useful reminder and measure repeat orders.'],
};

const block = (b) => {
  switch (b.t) {
    case 'cards':
      return sec(head(fmt(b.title), b.intro || '') + grid(b.items.map(tile)), '40px 24px');
    case 'rows':
      return sec((b.title ? head(fmt(b.title), b.intro || '') : '') + `<div>${b.items.map(([t, d]) => split(fmt(t), d)).join('')}</div>`, '40px 24px', 1100);
    case 'text':
      return sec(head(fmt(b.title), b.p), '40px 24px', 1000);
    case 'dark':
      return sec(dark(`<div style="flex:1 1 360px;display:flex;flex-direction:column;gap:14px"><h2 style="margin:0;font-size:36px;line-height:1.1;letter-spacing:-0.03em">${fmt(b.title).replace(/color:[^;"]+/g, `color:${LIME}`)}</h2><p style="margin:0;font-size:17px;line-height:1.7;color:#C9D6D3">${b.p}</p></div>${b.items ? `<div style="flex:1 1 400px">${checks(b.items)}</div>` : ''}`), '40px 24px');
    case 'steps':
      return sec(head(fmt(b.title), b.intro || '') + `<div style="display:flex;flex-wrap:wrap;gap:24px">${b.items.map(([t, d], i) => `<div style="flex:1 1 240px;display:flex;flex-direction:column;gap:10px"><span style="width:38px;height:38px;border-radius:50%;background:${INK};color:${LIME};display:flex;align-items:center;justify-content:center;font-weight:700">${i + 1}</span><div style="font-weight:700;font-size:19px">${t}</div><div style="font-size:15.5px;line-height:1.65;color:${MUT}">${d}</div></div>`).join('')}</div>`, '40px 24px');
    case 'chat':
      return sec(head(fmt(b.title), '') + `<div style="max-width:640px;display:flex;flex-direction:column;gap:12px">${b.items.map(([who, m]) => { const me = who === 'Team'; return `<div style="align-self:${me ? 'flex-end' : 'flex-start'};max-width:85%;background:${me ? '#EAF5C9' : '#fff'};border:1px solid ${BRD};border-radius:20px;padding:14px 18px;font-size:15.5px;line-height:1.55"><div style="font-size:12px;font-weight:700;letter-spacing:.06em;color:${DK};margin-bottom:4px">${who.toUpperCase()}</div>${m}</div>`; }).join('')}</div>`, '40px 24px', 1000);
    case 'related':
      return sec(head(fmt('Related *reading*'), '') + grid(b.items.map((s) => tile([GUIDES[s][0], GUIDES[s][1], `/resources/guides/${s}`, 'Read the guide']))), '40px 24px');
    case 'note':
      return sec(`<p style="margin:0;font-size:14.5px;line-height:1.6;color:${MUT};border-left:3px solid ${LIME};padding-left:16px;max-width:760px">${b.p}</p>`, '8px 24px 24px', 1100);
    case 'html':
      return b.html;
    default:
      throw new Error('unknown block ' + b.t);
  }
};

export function render(p) {
  const cta = p.cta || ['Discuss a project', '/contact#quote'];
  const btns = btn(cta[0], cta[1]) + (p.cta2 ? btn(p.cta2[0], p.cta2[1], false) : '');
  const crumbs = `<a href="/">Home</a>${p.crumb ? ' · ' + p.crumb.map(([l, h]) => (h ? `<a href="${h}">${l}</a>` : l)).join(' · ') : ''}`;
  let h = hero(crumbs, fmt(p.h1), p.lead, btns);
  for (const b of p.blocks || []) h += block(b);
  if (p.faq) h += faqSec(fmt(p.faqTitle || 'Common *questions*'), p.faq);
  if (p.band !== false) h += ctaBand(p.band?.[0] || 'Tell us what you would like to improve', p.band?.[1] || 'Tell us where you are getting stuck and we will suggest a sensible next step.', p.band?.[2] || cta[0], p.band?.[3] || cta[1]);
  return h;
}
