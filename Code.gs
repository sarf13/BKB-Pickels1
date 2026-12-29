const SHEET = 'Leads';
const FIELDS = ['name','mobile','whatsapp','area','email','products','pack','frequency','message','consent'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const p = (e && e.parameter) || {};
    if (p.website) return reply({ok:false, error:'Rejected'});
    if (!String(p.name || '').trim() || !/^[6-9]\d{9}$/.test(p.mobile || '') ||
        !String(p.area || '').trim() || !p.products || p.consent !== 'Yes')
      return reply({ok:false, error:'Invalid data'});

    lock.waitLock(15000);
    // Same number and same products within 10 minutes is a repeat
    const cache = CacheService.getScriptCache();
    const key = p.mobile + '|' + p.products;
    if (cache.get(key)) return reply({ok:true, duplicate:true});

    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(SHEET) || book.insertSheet(SHEET);
    if (sheet.getLastRow() === 0)
      sheet.appendRow(['Date & time','Name','Mobile','WhatsApp','Area','Email','Products','Pack size','Frequency','Message','Consent']);
    sheet.appendRow([new Date()].concat(FIELDS.map(f => safe(p[f]))));
    SpreadsheetApp.flush();
    cache.put(key, '1', 600);
    return reply({ok:true});
  } catch (err) {
    console.error(err);
    return reply({ok:false, error:'Server error'});
  } finally {
    lock.releaseLock();
  }
}

// Stops typed text from running as a spreadsheet formula
function safe(v) {
  const s = String(v || '').slice(0, 500);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
