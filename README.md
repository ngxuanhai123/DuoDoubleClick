# 🦉 DuoDoubleClick - Bấm Đúp = Enter trên Duolingo

![Version](https://img.shields.io/badge/version-1.0-blue)
![Tampermonkey](https://img.shields.io/badge/Tampermonkey-%E2%9C%93-00485B)
![Platform](https://img.shields.io/badge/platform-Duolingo-green)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

> 🖱️ **Bấm đúp chuột trái** bất kỳ đâu trên Duolingo để giả lập phím **Enter** — duyệt câu hỏi, nộp bài và tiếp tục bài học nhanh chóng mà không cần chạm tay vào bàn phím!

---

## 📖 Giới thiệu

Khi học ngoại ngữ trên Duolingo trên máy tính, thao tác bấm phím **Enter** trên bàn phím để kiểm tra đáp án và chuyển sang câu tiếp theo diễn ra hàng trăm lần mỗi bài học. 

**DuoDoubleClick** là một UserScript Tampermonkey siêu nhẹ giúp giải quyết triệt để vấn đề này:
- Cho phép bạn chỉ cần dùng chuột: **Double Click (nhấp đúp chuột trái)** vào bất kỳ vị trí trống nào trên màn hình.
- Script sẽ tự động phát tín hiệu phím **Enter** chuẩn của trình duyệt.
- Nếu giao diện Duolingo không bắt được sự kiện phím, script có cơ chế **Fallback Click** trực tiếp vào các nút "Check", "Continue", "Skip".

---

## 🎯 Tính năng nổi bật

| Tính năng | Chi tiết |
|-----------|---------|
| ⚡ **Double Click = Enter** | Giả lập đầy đủ bộ sự kiện bàn phím `keydown` + `keyup` (KeyCode 13 / 'Enter'). |
| 🛡️ **Bảo vệ ô nhập liệu** | Tự động bỏ qua khi nhấp đúp vào thẻ `<input>`, `<textarea>` hoặc vùng `isContentEditable` để bạn bôi đen từ vựng bình thường. |
| 🎯 **Cơ chế Fallback thông minh** | Tự động tìm và bấm trực tiếp các nút "Kiểm tra", "Tiếp tục" nếu sự kiện bàn phím bị trang web chặn. |
| 🪶 **Siêu nhẹ & Tối ưu** | Không sử dụng thư viện ngoài, không chạy vòng lặp ngầm, chỉ phản hồi khi có sự kiện `dblclick`. |
| 🔁 **Tự động cập nhật** | Tích hợp `@updateURL` và `@downloadURL` chính thức từ GitHub. |

---

## 🚀 Cài đặt

### Cách 1: Cài đặt trực tiếp (Khuyến nghị)

1. Cài tiện ích mở rộng **Tampermonkey** cho trình duyệt của bạn:
   - [Tampermonkey cho Google Chrome / Edge](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
   - [Tampermonkey cho Mozilla Firefox](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/)
2. Nhấp vào đường link cài đặt trực tiếp:  
   👉 **[Cài đặt DuoDoubleClick (ddc.js)](https://raw.githubusercontent.com/ngxuanhai123/DuoDoubleClick/main/ddc.js)**
3. Tampermonkey sẽ hiển thị màn hình xác nhận, nhấn **Install** (hoặc **Cập nhật**).

### Cách 2: Cài đặt thủ công

1. Mở tiện ích Tampermonkey trên trình duyệt -> Chọn **Create a new script** (+).
2. Xóa toàn bộ mã mặc định.
3. Sao chép toàn bộ nội dung file [`ddc.js`](ddc.js) và dán vào.
4. Nhấn **Ctrl + S** (hoặc `File` -> `Save`) để lưu lại.

---

## 💡 Cách sử dụng

1. Truy cập vào **[Duolingo](https://www.duolingo.com/)** và bắt đầu bài học.
2. Chọn đáp án bằng chuột.
3. **Nhấp đúp chuột trái** vào khoảng trống trên màn hình:
   - Lần 1: Xác nhận đáp án (nút *Kiểm tra* / *Check*).
   - Lần 2: Chuyển sang câu hỏi kế tiếp (nút *Tiếp tục* / *Continue*).
4. Khi cần gõ văn bản vào ô nhập liệu: Bạn vẫn có thể nhấp đúp để chọn từ trong ô nhập liệu như bình thường mà không sợ bị gửi bài sớm.

---

## 🔍 Kiến trúc & Giải thích mã nguồn

Toàn bộ logic của script nằm trong file [`ddc.js`](ddc.js):

### 1. Bộ lọc phần tử nhập liệu (`Editable Target Guard`)
```javascript
const tag = e.target.tagName.toLowerCase();
if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) {
    return;
}
```
*Mục đích:* Ngăn chặn hành vi giả lập Enter khi người dùng đang double-click để bôi đen từ/cụm từ trong ô gõ đáp án.

### 2. Giả lập sự kiện bàn phím chuẩn (`KeyboardEvent Dispatch`)
```javascript
const enterDown = new KeyboardEvent('keydown', {
    key: 'Enter',
    code: 'Enter',
    keyCode: 13,
    which: 13,
    bubbles: true,
    cancelable: true
});
const enterUp = new KeyboardEvent('keyup', { ... });
document.dispatchEvent(enterDown);
document.dispatchEvent(enterUp);
```
*Mục đích:* Gửi sự kiện nổi bọt (`bubbles: true`) từ gốc `document` để trình xử lý phím tắt nội bộ của ứng dụng Duolingo React kích hoạt.

### 3. Cơ chế dự phòng nhấp trực tiếp (`Fallback Button Click`)
```javascript
const buttonSelectors = [
    'button[data-test="player-next"]',
    'button[aria-label="Continue"]',
    'button[data-test="submit-section"]',
    'button[aria-disabled="false"]._2Hqkq',
];
```
*Mục đích:* Trong các phiên bản Duolingo mới hoặc ở một số dạng bài kiểm tra đặc thù, nếu sự kiện phím tắt không được lắng nghe ở cấp độ toàn cục, script sẽ quét các selector đặc trưng của nút hành động chính và gọi `.click()` trực tiếp nếu nút không bị `disabled`.

---

## 🛠️ Công nghệ

- **Ngôn ngữ:** JavaScript (ES6+)
- **API sử dụng:** DOM Events API (`dblclick`, `KeyboardEvent`, `dispatchEvent`), Document Query Selectors
- **Nền tảng hỗ trợ:** Tampermonkey, Violentmonkey trên mọi trình duyệt Chromium / Firefox / Safari

---

## 🔗 Liên kết liên quan

- 📦 **Cài đặt script:** https://raw.githubusercontent.com/ngxuanhai123/DuoDoubleClick/main/ddc.js
- 📂 **Kho lưu trữ GitHub:** https://github.com/ngxuanhai123/DuoDoubleClick

---

## ✍️ Tác giả

[**Ng Xuan Hai**](https://github.com/ngxuanhai123)
