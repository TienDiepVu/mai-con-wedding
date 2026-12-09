# Web-App Thiệp Cưới Hiện Đại — Chủ Đề Đỏ Chữ Hỉ

Ứng dụng web thiệp cưới xây dựng bằng **React + Vite + TypeScript + Tailwind CSS + Framer Motion**, mang phong cách trẻ trung hiện đại với tông màu Đỏ Chữ Hỉ, Kem Lụa và Vàng Champagne.

## 1. Khởi chạy ở máy cục bộ

```powershell
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:5173`.
Bạn có thể cá nhân hoá tên khách mời qua URL, ví dụ:
`http://localhost:5173/?guest=Anh+Tiến+Điệp`

## 2. Tuỳ chỉnh nội dung thiệp cưới

Mở file `src/config/weddingConfig.ts` để chỉnh sửa toàn bộ thông tin:
- Tên cô dâu, chú rể & song thân hai họ
- Ngày cưới (`weddingDateIso`, `weddingDateDisplay`, `lunarDateDisplay`)
- Câu chuyện tình yêu (`loveStory`)
- Lịch trình buổi lễ & link Google Maps (`events`, `mapEmbedUrl`)
- Danh sách ảnh album (`gallery`)
- Tài khoản ngân hàng tạo mã **VietQR** tự động (`bankAccounts`)
- File nhạc nền MP3 (`musicUrl`: đặt file vào `public/music.mp3` rồi điền `'/music.mp3'`; nếu để trống ứng dụng tự dùng giai điệu hộp nhạc nhẹ mặc định)

## 3. Kết nối lưu trữ thật cho RSVP & Sổ lời chúc

Sao chép `.env.example` thành `.env` và chọn một trong hai cách sau:

### Cách A: Dùng Supabase (Khuyên dùng)
1. Tạo dự án trên [Supabase](https://supabase.com/).
2. Vào **SQL Editor**, chạy toàn bộ nội dung trong file `supabase/schema.sql`.
3. Điền vào `.env`:
   ```env
   VITE_STORAGE_PROVIDER=supabase
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

### Cách B: Dùng Google Sheets (Google Apps Script)
1. Tạo một Google Sheet mới.
2. Vào **Extensions → Apps Script**, dán nội dung file `scripts/google-apps-script.gs` rồi **Deploy → New deployment → Web app** (quyền truy cập: *Anyone*).
3. Điền URL Web App vào `.env`:
   ```env
   VITE_STORAGE_PROVIDER=sheets
   VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/.../exec
   ```

*(Nếu chưa cấu hình `.env`, ứng dụng tự động dùng `localStorage` để bạn kiểm thử ngay.)*
