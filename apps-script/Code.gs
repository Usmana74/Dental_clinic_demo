/**
 * Google Apps Script: receives leads from the website, saves them to this
 * Google Sheet, and emails the clinic owner.
 *
 * Setup (see README, step 3):
 * 1. Open your Google Sheet > Extensions > Apps Script.
 * 2. Paste this whole file, set NOTIFY_EMAIL below, and save.
 * 3. Deploy > New deployment > Web app.
 *    Execute as: Me. Who has access: Anyone.
 * 4. Copy the web app URL into SHEET_WEBHOOK_URL.
 */

const NOTIFY_EMAIL = "your-email@example.com"; // change this to your own email
const SHEET_NAME = "Leads";
const HEADERS = ["Submitted at", "Name", "Phone", "Email", "Service", "Preferred time", "Source"];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getSheet_();

    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      safe_(data.name),
      safe_(data.phone),
      safe_(data.email),
      safe_(data.service),
      safe_(data.preferredTime),
      safe_(data.source),
    ]);

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: "New appointment request: " + safe_(data.name),
      body:
        "New lead from your website\n\n" +
        "Name: " + safe_(data.name) + "\n" +
        "Phone: " + safe_(data.phone) + "\n" +
        "Email: " + safe_(data.email) + "\n" +
        "Service: " + safe_(data.service) + "\n" +
        "Preferred time: " + safe_(data.preferredTime) + "\n\n" +
        "Open the sheet: " + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
    });

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Stops values starting with = + - @ from being run as spreadsheet formulas.
function safe_(value) {
  const s = String(value == null ? "" : value).slice(0, 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
