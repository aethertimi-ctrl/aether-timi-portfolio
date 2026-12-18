/* ==========================================================================
   AETHER TIMI — Vercel Serverless Contact Endpoint (Resend REST API)
   Zero dependencies · Free tier ready · Custom-domain ready via env vars:
     - RESEND_API_KEY (required): Your Resend API key
     - CONTACT_FROM   (optional): Defaults to 'Aether Timi Studio <onboarding@resend.dev>'
                                  Update to 'Aether Timi Studio <hello@yourdomain.com>'
                                  once you verify a custom domain in Resend.
     - CONTACT_TO     (optional): Defaults to 'aethertimi@gmail.com'
   ========================================================================== */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanText(val, maxLen) {
  return String(val || '').replace(/\r\n/g, '\n').trim().slice(0, maxLen);
}

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'object') return req.body;
  try {
    return JSON.parse(req.body);
  } catch (e) {
    // Support application/x-www-form-urlencoded fallback if submitted without JS
    const params = new URLSearchParams(req.body);
    const out = {};
    for (const [k, v] of params.entries()) out[k] = v;
    return out;
  }
}

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  // Same-origin protection (automatically adapts when you connect a custom domain)
  const origin = req.headers.origin;
  const host = (req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost !== host) {
        return res.status(403).json({ error: 'Cross-origin submissions are not permitted.' });
      }
    } catch (e) {
      return res.status(403).json({ error: 'Invalid request origin.' });
    }
  }

  const body = parseBody(req);

  // Silent honeypot check for automated HTML-form bots
  if (body._gotcha && String(body._gotcha).trim().length > 0) {
    return res.status(200).json({ ok: true });
  }

  const name = cleanText(body.name, 120);
  const email = cleanText(body.email, 160);
  const service = cleanText(body.service, 100) || 'Website Project';
  const pkg = cleanText(body.package, 120) || 'Not specified';
  const message = cleanText(body.message, 5000);

  if (!name) {
    return res.status(400).json({ error: 'Please enter your name.' });
  }
  if (!email || !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!message || message.length < 3) {
    return res.status(400).json({ error: 'Please share a brief overview of your project.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'Email service is being configured.' });
  }

  const fromAddr = process.env.CONTACT_FROM || 'Aether Timi Studio <onboarding@resend.dev>';
  const toAddr = process.env.CONTACT_TO || 'aethertimi@gmail.com';
  const subject = `Project Enquiry: ${service} — ${name}`;

  const plainText = [
    'New Project Enquiry — Aether Timi Studio',
    '========================================',
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Service: ${service}`,
    `Package: ${pkg}`,
    '',
    'Project Details:',
    message,
    '',
    '---',
    'Sent directly from aether-timi-portfolio (/contact). Reply directly to respond to the client.'
  ].join('\n');

  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px;background:#F6F2EB;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#161412;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E5DFD5;">
    <tr>
      <td style="padding:28px 32px;border-bottom:1px solid #E5DFD5;">
        <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#9A4620;font-weight:600;">Aether Timi Studio · New Enquiry</div>
        <h1 style="margin:8px 0 0;font-size:22px;line-height:1.25;font-weight:600;color:#161412;">${escapeHtml(service)}</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 32px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
          <tr>
            <td style="padding:8px 0;color:#5B534A;width:110px;vertical-align:top;">Client</td>
            <td style="padding:8px 0;color:#161412;font-weight:600;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#5B534A;vertical-align:top;">Email</td>
            <td style="padding:8px 0;"><a href="mailto:${escapeHtml(email)}" style="color:#9A4620;text-decoration:underline;">${escapeHtml(email)}</a></td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#5B534A;vertical-align:top;">Service</td>
            <td style="padding:8px 0;color:#161412;">${escapeHtml(service)}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#5B534A;vertical-align:top;">Package</td>
            <td style="padding:8px 0;color:#161412;">${escapeHtml(pkg)}</td>
          </tr>
        </table>
        <div style="margin-top:20px;padding-top:20px;border-top:1px solid #E5DFD5;">
          <div style="font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#5B534A;margin-bottom:10px;">Project Details</div>
          <div style="font-size:15px;line-height:1.65;color:#161412;white-space:pre-wrap;">${escapeHtml(message)}</div>
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:18px 32px;background:#FAF7F2;border-top:1px solid #E5DFD5;font-size:12px;color:#5B534A;">
        Hit <strong>Reply</strong> in your inbox to respond directly to ${escapeHtml(name)} (${escapeHtml(email)}).
      </td>
    </tr>
  </table>
</body>
</html>`;

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromAddr,
        to: [toAddr],
        reply_to: email,
        subject,
        html,
        text: plainText
      })
    });

    const data = await resendRes.json().catch(() => ({}));
    if (!resendRes.ok) {
      const errMsg = data.message || data.error || `Delivery error (${resendRes.status})`;
      return res.status(502).json({ error: errMsg });
    }

    return res.status(200).json({ ok: true, id: data.id || null });
  } catch (err) {
    return res.status(502).json({ error: 'Unable to reach email service right now.' });
  }
};
