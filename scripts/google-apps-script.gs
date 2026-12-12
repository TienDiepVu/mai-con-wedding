/**
 * Dán đoạn mã này vào Extensions -> Apps Script trong Google Sheets.
 * Script tạo tab chung "GuestResponses" để lưu RSVP và lời chúc.
 * Deploy -> New deployment -> Web app (Who has access: Anyone).
 */

var SHEET_NAME = 'GuestResponses';
var HEADERS = [
  'ID',
  'Tên khách',
  'Phía thiệp',
  'Trạng thái',
  'Sự kiện tham dự',
  'Số lượng',
  'Lời chúc',
  'Thời gian',
];

function ensureHeader(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    return;
  }

  var firstRow = sheet
    .getRange(1, 1, 1, Math.max(sheet.getLastColumn(), HEADERS.length))
    .getValues()[0];

  var hasCurrentHeader = HEADERS.every(function (header, index) {
    return String(firstRow[index] || '').trim() === header;
  });

  if (hasCurrentHeader) return;

  if (String(firstRow[0] || '').trim() === 'ID') {
    var columnMap = {};
    for (var i = 0; i < firstRow.length; i++) {
      columnMap[String(firstRow[i] || '').trim()] = i;
    }
    var lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      var oldRows = sheet
        .getRange(2, 1, lastRow - 1, firstRow.length)
        .getValues();
      var migratedRows = oldRows.map(function (row) {
        var side = String(row[columnMap['Phía thiệp']] || '');
        if (side === 'Khách nhà gái') side = 'bride';
        if (side === 'Khách nhà trai') side = 'groom';
        return [
          row[columnMap['ID']] || '',
          row[columnMap['Tên khách']] || '',
          side,
          row[columnMap['Trạng thái']] || '',
          row[columnMap['Sự kiện tham dự']] || '',
          row[columnMap['Số lượng']] || '',
          row[columnMap['Lời chúc']] || '',
          row[columnMap['Thời gian']] || '',
        ];
      });
      sheet.getRange(2, 1, migratedRows.length, HEADERS.length).setValues(migratedRows);
    }
  }

  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  if (sheet.getMaxColumns() > HEADERS.length) {
    sheet.deleteColumns(HEADERS.length + 1, sheet.getMaxColumns() - HEADERS.length);
  }
}

function getResponseSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  ensureHeader(sheet);
  return sheet;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var payload = JSON.parse(e.postData.contents);
    var sheet = getResponseSheet();

    if (payload.type === 'rsvp') {
      var rsvp = payload.data;
      var side = rsvp.invitationSide === 'bride' ? 'bride' : 'groom';
      var status = rsvp.status === 'attending' ? 'Tham dự' : 'Không thể tham dự';
      var events = rsvp.status === 'attending' && Array.isArray(rsvp.attendingEvents)
        ? rsvp.attendingEvents.join(', ')
        : '';

      var newRow = [
        rsvp.id || Utilities.getUuid(),
        rsvp.guestName || '',
        side,
        status,
        events,
        rsvp.status === 'attending' ? (rsvp.guestCount || 1) : 0,
        rsvp.note || '',
        rsvp.createdAt || new Date().toISOString(),
      ];

      var existingRow = 0;
      var existingId = '';
      var lastRow = sheet.getLastRow();

      if (lastRow > 1 && rsvp.id) {
        var ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
        for (var i = 0; i < ids.length; i++) {
          if (String(ids[i][0]).trim() === String(rsvp.id).trim()) {
            existingRow = i + 2;
            existingId = String(ids[i][0]).trim();
            break;
          }
        }
      }

      if (existingRow === 0 && lastRow > 1) {
        var names = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
        var sides = sheet.getRange(2, 3, lastRow - 1, 1).getValues();
        for (var j = 0; j < names.length; j++) {
          var oldName = String(names[j][0]).trim().toLowerCase();
          var newName = String(rsvp.guestName || '').trim().toLowerCase();
          var oldSide = String(sides[j][0]).trim();
          if (oldName === newName && (oldSide === side)) {
            existingRow = j + 2;
            existingId = String(
              sheet.getRange(existingRow, 1, 1, 1).getValue()
            ).trim();
            break;
          }
        }
      }

      newRow[0] = existingId || rsvp.id || Utilities.getUuid();
      if (existingRow > 0) {
        sheet.getRange(existingRow, 1, 1, HEADERS.length).setValues([newRow]);
      } else {
        sheet.appendRow(newRow);
      }
    } else {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: 'Loại dữ liệu không được hỗ trợ.' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: err.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  if (sheet) ensureHeader(sheet);
  var wishes = [];

  if (sheet && sheet.getLastRow() > 1) {
    var rows = sheet
      .getRange(2, 1, sheet.getLastRow() - 1, HEADERS.length)
      .getValues();

    for (var i = rows.length - 1; i >= 0; i--) {
      var message = String(rows[i][6] || '');
      if (!message) continue;
      var side = String(rows[i][2] || '');
      wishes.push({
        id: String(rows[i][0]),
        createdAt: String(rows[i][7]),
        authorName: String(rows[i][1]),
        relation: side === 'bride' ? 'Khách nhà gái' : 'Khách nhà trai',
        message: message,
      });
    }
  }

  return ContentService.createTextOutput(
    JSON.stringify({ wishes: wishes })
  ).setMimeType(ContentService.MimeType.JSON);
}
