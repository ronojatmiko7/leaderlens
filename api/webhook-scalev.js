// Scalev → Supabase: invite the buyer's email after a purchase.
//
// Security: every request must carry a valid X-Scalev-Hmac-Sha256 signature
// (Base64 HMAC-SHA256 of the raw body, keyed with the Scalev signing secret).
// Set SCALEV_WEBHOOK_SIGNING_SECRET in Vercel → Settings → Environment Variables.
// Until that variable exists the check is skipped (with a warning in the logs)
// so purchases keep provisioning during the switch-over.

const crypto = require('crypto');

function validSignature(rawBody, signature, secret) {
  if (!signature) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest();
  let received;
  try {
    received = Buffer.from(signature, 'base64');
  } catch {
    return false;
  }
  return received.length === expected.length && crypto.timingSafeEqual(received, expected);
}

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

async function POST(request) {
  const rawBody = Buffer.from(await request.arrayBuffer());
  const secret = process.env.SCALEV_WEBHOOK_SIGNING_SECRET;

  if (secret) {
    if (!validSignature(rawBody, request.headers.get('x-scalev-hmac-sha256'), secret)) {
      console.warn('Rejected webhook: invalid signature');
      return json(401, { error: 'Invalid signature' });
    }
  } else {
    console.warn('SCALEV_WEBHOOK_SIGNING_SECRET is not set: signature check skipped');
  }

  let payload;
  try {
    payload = JSON.parse(rawBody.toString('utf8'));
  } catch {
    return json(400, { error: 'Invalid JSON' });
  }

  if (payload?.event === 'business.test_event') {
    return json(200, { received: true, message: 'Test event ignored' });
  }

  const data = payload?.data || {};
  const email = data?.customer?.email || data?.buyer?.email || data?.email || payload?.email || null;
  if (!email) {
    console.error('No email in payload. Event:', payload?.event);
    return json(400, { error: 'Email not found in payload' });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  const response = await fetch(`${supabaseUrl}/auth/v1/invite`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${serviceRoleKey}`,
      apikey: serviceRoleKey,
    },
    body: JSON.stringify({ email, data: { source: 'scalev' } }),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    const msg = result?.msg || result?.message || '';
    if (msg.includes('already') || result?.code === 'email_exists') {
      return json(200, { success: true, message: 'User already exists' });
    }
    console.error('Supabase invite failed:', response.status, result?.code || msg);
    return json(500, { error: 'Failed to invite' });
  }

  return json(200, { success: true });
}

function GET() {
  return json(405, { error: 'Method not allowed' });
}

module.exports = { POST, GET };
