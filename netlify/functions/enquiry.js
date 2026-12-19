// Every enquiry from the site, mailed to the school.
//
// Both forms (the vacation enquiry form and the contact form) post here. This
// function validates the submission and sends one email to
// principal@tgse.org.in containing every field the person entered. It answers
// success ONLY when the mail provider accepted the message, so the page can
// never say "thank you" for an enquiry that was not actually sent.
//
// Environment variables (set in Netlify, never in the repo):
//   RESEND_API_KEY    the mail provider's key
//   TGSE_MAIL_FROM    the sender, on a domain verified with the provider
//   TGSE_MAIL_TO      optional, defaults to principal@tgse.org.in
//
// Until the key and sender are set the endpoint answers 503 "not_configured"
// and the forms fall back to today's behaviour, so nothing is lost in the
// meantime and nothing pretends to have been sent.

const MAIL_TO_DEFAULT = 'principal@tgse.org.in';
const MAIL_API = 'https://api.resend.com/emails';

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body),
});

const clean = (value, limit) =>
  String(value == null ? '' : value).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, limit);

const MAX = { name: 120, phone: 20, email: 160, message: 2000, grade: 40 };

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { ok: false, error: 'method_not_allowed' });

  let input;
  try {
    input = JSON.parse(event.body || '{}');
  } catch (error) {
    return json(400, { ok: false, error: 'bad_json' });
  }

  // Honeypot: a real parent never fills the hidden field.
  if (clean(input.botField, 40)) return json(200, { ok: true, ignored: true });

  const source = clean(input.source, 20) === 'contact' ? 'contact' : 'vacation';
  const name = clean(input.name, MAX.name);
  const phone = clean(input.phone, MAX.phone);
  const email = clean(input.email, MAX.email);
  const message = clean(input.message, MAX.message);
  const studentName = clean(input.studentName, MAX.name);
  const gradeNow = clean(input.gradeNow, MAX.grade);
  const gradeWanted = clean(input.gradeWanted, MAX.grade);
  const atTgse = clean(input.atTgse, 10);
  const previousSchool = clean(input.previousSchool, MAX.name);

  if (source === 'contact') {
    if (!name || !message) return json(400, { ok: false, error: 'missing_name_or_message' });
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json(400, { ok: false, error: 'bad_email' });
  } else {
    if (!name || phone.replace(/\D/g, '').length !== 10) {
      return json(400, { ok: false, error: 'missing_name_or_phone' });
    }
    if (!gradeNow || !gradeWanted || !atTgse) return json(400, { ok: false, error: 'missing_grade' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.TGSE_MAIL_FROM;
  const to = process.env.TGSE_MAIL_TO || MAIL_TO_DEFAULT;
  if (!apiKey || !from) return json(503, { ok: false, error: 'not_configured' });

  const fields = [
    ['Form', source === 'contact' ? 'Contact form' : 'Vacation classes form'],
    ['Name', name],
    ['Phone', phone],
    ['Email', email],
    ['Student', studentName],
    ['Grade now', gradeNow],
    ['Grade wanted', gradeWanted],
    ['Already at TGSE', atTgse],
    ['Previous school', previousSchool],
    ['Message', message],
    ['Received', new Date().toISOString()],
  ].filter(([, value]) => value);

  const subject = `Website enquiry: ${name}${phone ? ' - ' + phone : ''}`;
  const text = fields.map(([label, value]) => `${label}: ${value}`).join('\n');
  const html = `<h2 style="font-family:sans-serif">Website enquiry</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${fields
    .map(
      ([label, value]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#555;vertical-align:top">${escapeHtml(label)}</td><td style="padding:4px 0">${escapeHtml(value)}</td></tr>`
    )
    .join('')}</table>`;

  try {
    const response = await fetch(MAIL_API, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], reply_to: email || undefined, subject, text, html }),
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error('enquiry mail refused', response.status, detail.slice(0, 300));
      return json(502, { ok: false, error: 'not_sent' });
    }

    return json(200, { ok: true });
  } catch (error) {
    console.error('enquiry mail failed', error && error.message);
    return json(502, { ok: false, error: 'not_sent' });
  }
};
