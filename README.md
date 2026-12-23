# Tiếng Nhật từ số 0

Ứng dụng web học tiếng Nhật bằng tiếng Việt. Trang tĩnh thuần HTML, CSS, JavaScript: không cần cài gói, không cần bước build, không cần máy chủ hay cơ sở dữ liệu.

## Đưa lên web

Đăng nguyên thư mục này lên bất kỳ dịch vụ trang tĩnh nào (GitHub Pages, Vercel, Netlify, Cloudflare Pages, Firebase Hosting).

- Thư mục gốc để đăng: chính thư mục này, có `index.html`.
- Lệnh build: để trống.
- Framework: không có (static / Other).
- Các đường dẫn đều là tương đối nên chạy được cả trong thư mục con.
- Nên dùng HTTPS, vì nút chép góp ý cần HTTPS mới chép tự động được.

Chạy thử trên máy: `python3 -m http.server 8000` rồi mở http://localhost:8000. Mở thẳng `index.html` bằng cách bấm đúp thì mục "Bài mới mỗi ngày" không tải được.

## Các tệp

| Tệp | Nội dung |
| --- | --- |
| `index.html` | Khung trang và toàn bộ CSS |
| `app.js` | Logic: lộ trình, bài học, bài tập, tập viết, ôn tập, góp ý |
| `data.js` | 34 bài của khoá chính |
| `daily.json` | Bài mới mỗi ngày |
| `strokes.js` | Thứ tự nét chữ |

## Thêm bài mới mỗi ngày

Trang tự mở bài trong `daily.json` khi tới ngày ghi ở `date`, theo giờ máy người học. Tệp hiện có bài từ 2026-12-23 đến 2027-01-21. Sau đó phải thêm bài mới rồi đăng lại.

Mỗi bài là một đối tượng, thêm vào trước dòng `{"end":true}` (ví dụ dưới rút gọn, bài thật cần đủ số từ và câu):

```json
{
  "date": "2027-01-22",
  "title": "Tên bài tiếng Việt",
  "sign": "すしや",
  "intro": "Học bài này để làm gì.",
  "pattern": { "parts": ["N", "が", "すき", "です"], "vi": "Tôi thích N", "explain": "Giải thích mẫu câu." },
  "words": [{ "k": "みせ", "j": "店", "v": "cửa hàng", "hv": "điếm" }],
  "sentences": [{ "k": "すし が すき です。", "j": "寿司が好きです。", "v": "Tôi thích sushi." }],
  "culture": "Mẹo đời sống ở Nhật."
}
```

Quy tắc, sai thì trang bỏ qua mục đó:

- `words[].k` và `sign`: chỉ hiragana, katakana và dấu cách. Mỗi bài cần ít nhất 3 từ và 2 câu.
- `sentences[].k`: chỉ kana và dấu câu Nhật, tách từng từ và trợ từ bằng dấu cách. Romaji và bài tập xếp câu được tạo tự động từ đây.
- `j` là cách viết thật có kanji. `hv` là âm Hán Việt, không có thì bỏ.
- Mỗi ngày một bài, không trùng ngày.

## Dữ liệu người học

Tiến độ và cài đặt lưu trong `localStorage` của trình duyệt (khoá `nihongo-so-0`), không gửi đi đâu. Khi sửa mã, giữ nguyên khoá này và `id` của các bài để người đang học không mất tiến độ. Nút "Góp ý" chép nội dung để người dùng tự dán vào tin nhắn.

## Nguồn và giấy phép

Dữ liệu nét chữ trong `strokes.js` lấy từ [KanjiVG](https://kanjivg.tagaini.net) của Ulrich Apel, giấy phép CC BY-SA 3.0, đã rút gọn số lẻ toạ độ. Giữ dòng ghi nguồn ở chân trang khi đăng lại. Phông chữ tải từ Google Fonts: Be Vietnam Pro và M PLUS 1p.
