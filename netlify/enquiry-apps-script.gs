/**
 * The school's enquiry record: one Sheet row per enquiry, plus an email to
 * principal@tgse.org.in. Both from the school's own Google account, so no
 * Google Cloud project, API key or mail provider is needed.
 *
 * SET-UP (about five minutes, in the school's Google account)
 * 1. Create a Google Sheet named "TGSE website enquiries". Copy its URL.
 * 2. In that Sheet: Extensions > Apps Script. Delete what is there, paste this
 *    whole file.
 * 3. Change SECRET below to a long random string. Keep a copy of it.
 * 4. Deploy > New deployment > gear icon > Web app.
 *      Description: enquiries
 *      Execute as: Me
 *      Who has access: Anyone
 *    Deploy, allow the permissions it asks for (it needs to edit the Sheet and
 *    send mail as you), and copy the Web app URL. It ends in /exec.
 * 5. Give the agent two things: that /exec URL, and the SECRET string.
 *
 * WHAT IT DOES
 * A POST with the right secret appends a row and emails principal@ with a copy
 * to director@. It answers {"ok":true} only when BOTH the row and the mail
 * worked. If the row is written but the mail fails, it answers
 * {"ok":false,"step":"mail"} so the website can tell the parent the truth
 * instead of showing a thank-you.
 *
 * On the cc: Gmail accepts a message with a cc that does not exist and bounces
 * it later, asynchronously, so a bad cc address cannot be detected here. The
 * success check is therefore "the row is written and Gmail accepted the
 * message with both addresses on it". A wrong cc must not fail the enquiry,
 * because the principal@ copy still arrives and the parent would otherwise be
 * told their enquiry failed when it did not.
 */

var SECRET = 'REPLACE-WITH-A-LONG-RANDOM-STRING';
var NOTIFY = 'principal@tgse.org.in';
var CC = 'director@tgse.org.in';
var SHEET_NAME = 'Enquiries';
var HEADERS = ['Received', 'Form', 'Name', 'Phone', 'Email', 'Student', 'Grade now',
  'Grade wanted', 'Already at TGSE', 'Previous school', 'Message'];

function doPost(e) {
  var out = function (obj) {
    return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
  };

  try {
    var data = JSON.parse(e.postData.contents);
    if (data.secret !== SECRET) return out({ ok: false, step: 'secret' });

    var book = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);

    var row = [
      new Date(),
      data.source === 'contact' ? 'Contact form' : 'Vacation classes form',
      data.name || '',
      data.phone || '',
      data.email || '',
      data.studentName || '',
      data.gradeNow || '',
      data.gradeWanted || '',
      data.atTgse || '',
      data.previousSchool || '',
      data.message || ''
    ];

    try {
      sheet.appendRow(row);
      SpreadsheetApp.flush();
    } catch (err) {
      return out({ ok: false, step: 'sheet' });
    }

    try {
      MailApp.sendEmail({
        to: NOTIFY,
        cc: CC,
        subject: 'Website enquiry: ' + (data.name || 'no name') + (data.phone ? ' - ' + data.phone : ''),
        body: [
          'Form: ' + (data.source === 'contact' ? 'Contact form' : 'Vacation classes form'),
          'Sent to: ' + NOTIFY + ', cc ' + CC,
          'Name: ' + (data.name || ''),
          'Phone: ' + (data.phone || ''),
          'Email: ' + (data.email || ''),
          'Student: ' + (data.studentName || ''),
          'Grade now: ' + (data.gradeNow || ''),
          'Grade wanted: ' + (data.gradeWanted || ''),
          'Already at TGSE: ' + (data.atTgse || ''),
          'Previous school: ' + (data.previousSchool || ''),
          'Received: ' + (data.receivedAt || new Date().toISOString()),
          '',
          'Message:',
          data.message || '(none)'
        ].join('\n')
      });
    } catch (err) {
      return out({ ok: false, step: 'mail' });
    }

    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, step: 'parse' });
  }
}
