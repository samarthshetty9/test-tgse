// Every enquiry from the site: one row in the school's Sheet and one email to
// principal@tgse.org.in.
//
// Both site forms post here. This function validates the submission and hands
// it to the school's own Google Apps Script web app, which appends the row and
// sends the email from the school's Google account. The function answers
// success ONLY when that script confirms both the row and the mail, so the page
// can never say "thank you" for an enquiry that was not recorded.
//
// Environment variables (set in Netlify, never in the repo):
//   TGSE_SHEET_WEBHOOK   the Apps Script web app URL (ends in /exec)
//   TGSE_WEBHOOK_SECRET  the shared secret the script checks
//
// Until both are set the endpoint answers 503 "not_configured" and the forms
// fall back to today's behaviour, so enquiries are still captured and nothing
// pretends to be saved.

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body),
});

const clean = (value, limit) =>
  String(value == null ? '' : value).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, limit);

const MAX = { name: 120, phone: 20, email: 160, message: 2000, grade: 40 };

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

  const webhook = process.env.TGSE_SHEET_WEBHOOK;
  const secret = process.env.TGSE_WEBHOOK_SECRET;
  if (!webhook || !secret) return json(503, { ok: false, error: 'not_configured' });

  const record = {
    secret,
    source,
    receivedAt: new Date().toISOString(),
    name,
    phone,
    email,
    studentName,
    gradeNow,
    gradeWanted,
    atTgse,
    previousSchool,
    message,
  };

  try {
    const response = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(20000),
    });
    const text = await response.text();
    let result = {};
    try {
      result = JSON.parse(text || '{}');
    } catch (error) {
      result = {};
    }
    if (!response.ok || result.ok !== true) {
      console.error('enquiry not recorded', response.status, result.step || '', text.slice(0, 300));
      return json(502, { ok: false, error: 'not_recorded' });
    }
    return json(200, { ok: true });
  } catch (error) {
    console.error('enquiry webhook failed', error && error.message);
    return json(502, { ok: false, error: 'not_recorded' });
  }
};
