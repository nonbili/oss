---
title: Kiểu và script tùy chỉnh
description: Thêm CSS và JavaScript của riêng bạn vào YouTube và YouTube Music trong NouTube.
sidebar:
  order: 8
---
NouTube có các công tắc để ẩn Shorts, bình luận và những phần khác của YouTube. Xem [Phát video và xem không xao nhãng](/vi/noutube/playback/) để biết về các công tắc đó. Với những thứ khác, bạn có thể thêm CSS và JavaScript của riêng mình trong **Cài đặt → Kiểu và tập lệnh người dùng**.

## Thêm kiểu

1. Chạm vào **Thêm kiểu** và nhập tên.
2. Viết CSS, hoặc chạm vào nút thư mục để tải từ tệp.
3. Chạm vào **Lưu**.

Ví dụ, đoạn CSS sau chuyển hình thu nhỏ của video sang màu xám:

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

Kiểu áp dụng cho cả YouTube và YouTube Music. YouTube dùng các trang khác nhau trên điện thoại và máy tính, nên kiểu viết cho loại này có thể không hoạt động trên loại kia.

## Thêm script

1. Chạm vào **Thêm tập lệnh** và nhập tên.
2. Viết JavaScript, hoặc chạm vào nút thư mục để tải từ tệp.
3. Chạm vào **Chạy** để thử trên trang hiện tại, rồi chạm vào **Lưu**.

Ví dụ, script sau cuộn trở lại đầu trang:

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

Mỗi script có hai tùy chọn:

- **Ghim vào thanh công cụ:** Thêm một nút vào thanh công cụ để bạn chạy script khi cần. Nếu bạn ghim nhiều script, nút này sẽ mở một danh sách.
- **Chạy khi tài liệu bắt đầu tải:** Chạy script trước khi trang được dựng. Dùng tùy chọn này cho các script cần thay đổi điều gì đó trước khi YouTube tải. Tùy chọn này chưa có trên máy tính.

Các script đang bật cũng chạy mỗi khi một trang được tải, kể cả những script đã ghim. Việc chuyển từ video này sang video khác thường không tải trang mới, nên script sẽ không chạy lại.

![Trình chỉnh sửa kiểu tùy chỉnh của NouTube với một kiểu tên là Gray thumbnails](/screenshots/noutube/customization/style-editor.webp "Một kiểu chỉ cần tên và một ít CSS.")
![Trình chỉnh sửa script tùy chỉnh của NouTube với một script tên là Back to top được ghim vào thanh công cụ](/screenshots/noutube/customization/script-editor.webp "Thử script bằng nút “Chạy” trước khi lưu.")

## Nhập userscript

Khi bạn tải một tệp userscript, NouTube đọc tên và thời điểm chạy của script. NouTube bỏ qua các quy tắc `@match`, nên script chạy trên cả YouTube và YouTube Music. NouTube không cung cấp các hàm `GM_` mà một số userscript cần, nên những script đó có thể không hoạt động.

Script có thể đọc và thay đổi mọi thứ trên YouTube, kể cả tài khoản của bạn nếu bạn đã đăng nhập. Chỉ thêm những script bạn tin tưởng.

## Sao lưu kiểu và script

**Xuất cài đặt** trong **Cài đặt → Nhập & xuất** lưu các kiểu và script cùng với cài đặt của bạn. Xem [Đồng bộ và sao lưu](/vi/noutube/sync-and-backup/).

## Khi có thứ ngừng hoạt động

YouTube thay đổi thường xuyên, và kiểu hoặc script có thể bị hỏng theo. Dùng các công tắc trong **Kiểu và tập lệnh người dùng** để tắt lần lượt từng mục và tìm nguyên nhân. Các quy tắc ngắn là dễ sửa nhất.
