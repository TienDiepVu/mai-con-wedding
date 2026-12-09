/**
 * Dán đoạn mã này vào Extensions -> Apps Script trong Google Sheets.
 * Tạo 2 tab tên chính xác là: "RSVPs" và "Wishes".
 * Sau đó Deploy -> New deployment -> Web app (Who has access: Anyone).
 */

function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (payload.type === 'rsvp') {
      var rsvpSheet = ss.getSheetByName('RSVPs') || ss.insertSheet('RSVPs');
      if (rsvpSheet.getLastRow() === 0) {
        rsvpSheet.appendRow([
          'Thời gian',
          'Tên khách',
          'Số điện thoại',
          'Trạng thái',
          'Số lượng',
          'Sự kiện tham dự',
          'Ghi chú',
        ]);
      }
      var d = payload.data;
      rsvpSheet.appendRow([
        new Date().toISOString(),
        d.guestName || '',
        d.phone || '',
        d.status === 'attending' ? 'Tham dự' : 'Không thể tham dự',
        d.guestCount || 1,
        Array.isArray(d.attendingEvents) ? d.attendingEvents.join(', ') : '',
        d.note || '',
      ]);
    }

    if (payload.type === 'wish') {
      var wishSheet = ss.getSheetByName('Wishes') || ss.insertSheet('Wishes');
      if (wishSheet.getLastRow() === 0) {
        wishSheet.appendRow(['ID', 'Thời gian', 'Người gửi', 'Quan hệ', 'Lời chúc']);
      }
      var w = payload.data;
      wishSheet.appendRow([
        w.id || Utilities.getUuid(),
        w.createdAt || new Date().toISOString(),
        w.authorName || '',
        w.relation || 'Khách mời',
        w.message || '',
      ]);
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: err.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var wishSheet = ss.getSheetByName('Wishes');
  var wishes = [];

  if (wishSheet && wishSheet.getLastRow() > 1) {
    var rows = wishSheet.getRange(2, 1, wishSheet.getLastRow() - 1, 5).getValues();
    for (var i = rows.length - 1; i >= 0; i--) {
      wishes.push({
        id: String(rows[i][0]),
        createdAt: String(rows[i][1]),
        authorName: String(rows[i][2]),
        relation: String(rows[i][3]),
        message: String(rows[i][4]),
      });
    }
  }

  return ContentService.createTextOutput(JSON.stringify({ wishes: wishes })).setMimeType(
    ContentService.MimeType.JSON
  );
}
