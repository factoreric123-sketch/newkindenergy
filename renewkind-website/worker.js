/**
 * Cloudflare Worker contact endpoint for RenewKind.
 * Required secret: RESEND_API_KEY
 * Sends all valid contact submissions to info@renewkind.com.
 */
const ALLOWED_ORIGINS = new Set([
  'https://renewkind.com',
  'https://www.renewkind.com',
  'https://renewkind-website.stephen-991.workers.dev'
]);

function corsHeaders(origin) {
  const headers = new Headers({
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  });
  if (ALLOWED_ORIGINS.has(origin)) headers.set('Access-Control-Allow-Origin', origin);
  return headers;
}

function json(data, status, origin) {
  const headers = corsHeaders(origin);
  headers.set('Content-Type', 'application/json; charset=utf-8');
  headers.set('Cache-Control', 'no-store');
  return new Response(JSON.stringify(data), { status, headers });
}

function clean(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';

    if (request.method === 'OPTIONS') {
      if (!ALLOWED_ORIGINS.has(origin)) return new Response(null, { status: 403 });
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    // Anything that is not an API call is the static website (served from the assets binding).
    if (!url.pathname.startsWith('/api/')) {
      return env.ASSETS ? env.ASSETS.fetch(request) : new Response('Not found', { status: 404 });
    }

    if (url.pathname !== '/api/contact') return json({ error: 'Not found.' }, 404, origin);
    if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405, origin);
    if (!ALLOWED_ORIGINS.has(origin)) return json({ error: 'This website origin is not allowed.' }, 403, origin);

    const contentType = request.headers.get('Content-Type') || '';
    if (!contentType.toLowerCase().includes('application/json')) {
      return json({ error: 'Please submit the form using the website.' }, 415, origin);
    }

    const declaredLength = Number(request.headers.get('Content-Length') || 0);
    if (declaredLength > 12000) return json({ error: 'Your message is too long.' }, 413, origin);

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: 'The form submission was not valid.' }, 400, origin);
    }

    // Honeypot: silently accept bot submissions without sending email.
    if (clean(body.company_website, 200)) return json({ ok: true }, 200, origin);

    const firstName = clean(body.first_name, 60);
    const lastName = clean(body.last_name, 60);
    const name = `${firstName} ${lastName}`.trim();
    const email = clean(body.email, 254);
    const phone = clean(body.phone, 30);
    const message = clean(body.message, 3000);
    const permission = body.permission === true;

    if (!firstName || !lastName || !email || !permission) {
      return json({ error: 'Please complete the required fields and consent checkbox.' }, 400, origin);
    }
    if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
      return json({ error: 'Please enter a valid email address.' }, 400, origin);
    }
    if (phone && !/^[0-9+().\-\s]{7,30}$/.test(phone)) {
      return json({ error: 'Please enter a valid phone number or leave it blank.' }, 400, origin);
    }
    if (!env.RESEND_API_KEY) return json({ error: 'Email delivery is not configured yet. Please try again later.' }, 503, origin);

    const text = [
      'New RenewKind website inquiry',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || 'Not provided'}`,
      '',
      'Message:',
      message || 'No additional message provided.',
      '',
      'Contact permission: Yes'
    ].join('\n');

    let resendResponse;
    try {
      resendResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: 'RenewKind Website <contact@renewkind.com>',
          to: ['info@renewkind.com'],
          reply_to: email,
          subject: `RenewKind website inquiry from ${name}`,
          text
        })
      });
    } catch {
      return json({ error: 'Email service could not be reached. Please try again later.' }, 502, origin);
    }

    if (!resendResponse.ok) {
      // Keep provider details out of the public response. Check Worker logs for diagnostics.
      console.error('Resend API returned status', resendResponse.status);
      return json({ error: 'We could not send your message right now. Please try again later.' }, 502, origin);
    }

    return json({ ok: true }, 200, origin);
  }
};
