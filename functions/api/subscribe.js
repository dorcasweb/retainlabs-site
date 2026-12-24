// Cloudflare Pages Function: POST /api/subscribe
// Env (Pages > Settings > Environment variables, encrypted): MAILERLITE_API_KEY, MAILERLITE_NEWSLETTER_GROUP_ID
export async function onRequestPost({ request, env }) {
  const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });
  let body; try { body = await request.json(); } catch { return json({ error: 'Invalid request' }, 400); }
  const email = String(body.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Please enter a valid email address.' }, 400);
  if (!env.MAILERLITE_API_KEY) return json({ error: 'Newsletter is not connected yet.' }, 503);
  const r = await fetch('https://connect.mailerlite.com/api/subscribers', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.MAILERLITE_API_KEY}`, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ email, groups: env.MAILERLITE_NEWSLETTER_GROUP_ID ? [env.MAILERLITE_NEWSLETTER_GROUP_ID] : [], fields: { lead_source: String(body.page || '/').slice(0, 100) } }),
  });
  if (!r.ok && r.status !== 422) return json({ error: 'Could not subscribe right now. Please try again.' }, 502);
  return json({ ok: true });
}
