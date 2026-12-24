// Cloudflare Pages Function: POST /api/leak-check
// Saves the person to MailerLite (group MAILERLITE_LEAKCHECK_GROUP_ID) with their score, so a MailerLite automation can email the plan.
// If they ticked the box, also adds them to the newsletter group. Env: MAILERLITE_API_KEY, MAILERLITE_LEAKCHECK_GROUP_ID, MAILERLITE_NEWSLETTER_GROUP_ID
export async function onRequestPost({ request, env }) {
  const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });
  let b; try { b = await request.json(); } catch { return json({ error: 'Invalid request' }, 400); }
  const email = String(b.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Please enter a valid email address.' }, 400);
  if (!env.MAILERLITE_API_KEY) return json({ error: 'not connected' }, 503);
  const groups = [env.MAILERLITE_LEAKCHECK_GROUP_ID, b.newsletter ? env.MAILERLITE_NEWSLETTER_GROUP_ID : null].filter(Boolean);
  const r = await fetch('https://connect.mailerlite.com/api/subscribers', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.MAILERLITE_API_KEY}`, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ email, groups, fields: { lead_source: 'leak-check', leak_score: String(Number(b.score) || 0), top_leak: String(b.topLeak || '').slice(0, 100) } }),
  });
  if (!r.ok) return json({ error: 'Could not save right now.' }, 502);
  return json({ ok: true });
}
