// Cloudflare Pages Function: POST /api/contact  (quote requests)
// Stores the request in MailerLite (group MAILERLITE_LEADS_GROUP_ID) so it appears in your account and can trigger an automation.
// Env: MAILERLITE_API_KEY, MAILERLITE_LEADS_GROUP_ID
export async function onRequestPost({ request, env }) {
  const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });
  let b; try { b = await request.json(); } catch { return json({ error: 'Invalid request' }, 400); }
  const f = b.fields || {};
  const val = (...keys) => keys.map((k) => String(f[k] || '').trim()).find(Boolean) || '';
  const name = val('Your name', 'Full name');
  const company = val('Business name');
  const reach = val('How should we reach you?', 'you@company.com');
  const phone = val('+234 ...');
  const message = val('A few lines about your business and goal');
  const known = new Set(['Your name','Full name','Business name','Company','How should we reach you?','you@company.com','+234 ...','A few lines about your business and goal','']);
  const extra = Object.entries(f).filter(([k, v]) => !known.has(k) && String(v || '').trim()).map(([k, v]) => `${k} ${String(v).trim()}`).join('; ');
  const email = [reach, val('you@company.com')].find((x) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x));
  if (!name || (!email && !reach && !phone)) return json({ error: 'Please add your name and how to reach you.' }, 400);
  if (!env.MAILERLITE_API_KEY) return json({ error: 'The form is not connected yet. Please message us on WhatsApp.' }, 503);
  const note = [`Interests: ${(b.interests || []).join(', ') || 'n/a'}`, `Contact: ${reach || phone}`, phone && `WhatsApp: ${phone}`, message && `Message: ${message}`, extra && `Training: ${extra}`].filter(Boolean).join(' | ').slice(0, 1000);
  if (!email) return json({ error: 'Please include an email address so we can reply.' }, 400);
  const r = await fetch('https://connect.mailerlite.com/api/subscribers', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.MAILERLITE_API_KEY}`, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ email, groups: env.MAILERLITE_LEADS_GROUP_ID ? [env.MAILERLITE_LEADS_GROUP_ID] : [], fields: { name, company, phone, lead_source: 'quote-form', notes: note } }),
  });
  if (!r.ok) return json({ error: 'Could not send right now. Please message us on WhatsApp.' }, 502);
  return json({ ok: true });
}
