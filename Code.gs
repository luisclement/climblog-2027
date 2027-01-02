/**
 * ClimbLog_Plan_API — Google Apps Script Web App
 * Bound to: Climbing_Training_Log_2027 (Google Sheets)
 * Tab read: Upcoming_Plan (Row 1 headers -> JSON keys, Col A -> YYYY-MM-DD date)
 *
 * Endpoints:
 *   GET /exec                 -> Today's session JSON (Europe/Paris)
 *   GET /exec?date=YYYY-MM-DD -> Specific date JSON
 *   GET /exec?all=1           -> { today, upcoming: [...] } for offline PWA caching
 */
function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Upcoming_Plan');
  const tz = ss.getSpreadsheetTimeZone() || 'Europe/Paris';
  const [headers, ...rawRows] = sheet.getDataRange().getValues();
  const norm = v => v instanceof Date
    ? Utilities.formatDate(v, tz, 'yyyy-MM-dd')
    : String(v).trim();
  const rows = rawRows
    .filter(r => String(r[0]).trim() !== '')
    .map(r => Object.fromEntries(headers.map((h, i) => [h, i === 0 ? norm(r[i]) : r[i]])));
  const target = (e && e.parameter && e.parameter.date)
    || Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const today = rows.find(r => r.date === target) || rows[rows.length - 1] || null;
  const payload = (e && e.parameter && e.parameter.all === '1')
    ? { today, upcoming: rows }
    : (today || { error: 'No plan found for ' + target });
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
