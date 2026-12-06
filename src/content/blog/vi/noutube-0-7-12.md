---
title: "NouTube 0.7.12 cho phép sắp xếp lại các nút điều khiển phát trên Android"
description: "Đặt các nút điều khiển phát ở vị trí bạn muốn trên Android, giữ ảnh bìa trong bản tải xuống Opus và chọn từ 26 ngôn ngữ ứng dụng."
date: 2026-12-06
product: noutube
---

Trong NouTube 0.7.12, bạn có thể đưa **Tốc độ phát** và **Chất lượng video** lên đầu thanh công cụ Android để dễ dàng thao tác ngay khi đang xem. Bản cập nhật cũng thêm ảnh bìa vào bản tải xuống Opus trên Android và nâng tổng số ngôn ngữ của NouTube lên 26.

## Đặt các nút điều khiển phát trong tầm tay

Trên Android, mở **Cài đặt → Giao diện → Các nút trên thanh công cụ**. Kéo **Tốc độ phát** và **Chất lượng video** lên đầu danh sách để chúng xuất hiện đầu tiên trên thanh công cụ khi bạn xem video. **Hẹn giờ ngủ**, **Hàng đợi** và **Tập lệnh đã ghim** cũng có thể được sắp xếp lại từ cùng danh sách này.

Vuốt ngang trên thanh công cụ để truy cập thêm các nút khác. Phần mép mờ cho biết vẫn còn thêm nút có thể cuộn tới. Theo mặc định, các nút điều khiển phát nằm ở cuối để các nút điều hướng của bạn luôn cố định vị trí khi các nút điều khiển phát xuất hiện và ẩn đi.

![Cài đặt Giao diện trên Android với Tốc độ phát và Chất lượng video được bật ở hai hàng đầu tiên dưới Các nút trên thanh công cụ, kèm tay cầm kéo ở bên phải](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "Kéo Tốc độ phát và Chất lượng video lên đầu mục Các nút trên thanh công cụ.")
![Trang xem NouTube đang phát Big Buck Bunny ở chế độ dọc, với tốc độ 1x và chất lượng Tự động nằm đầu tiên trên thanh công cụ cùng phần mép mờ trên các nút có thể cuộn](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "Tốc độ và chất lượng xuất hiện đầu tiên trên thanh công cụ trang xem, với mép mờ báo hiệu vẫn còn thêm nút để cuộn.")

## Giữ ảnh bìa trong bản tải xuống Opus

Khi bạn tải xuống âm thanh ở định dạng Opus trên Android, NouTube sẽ nhúng siêu dữ liệu bản nhạc và hình thu nhỏ video vào tệp `.opus`. Trình phát âm thanh tương thích có thể hiển thị tiêu đề và ảnh bìa khi bạn mở tệp.

![Trình phát âm thanh VLC hiển thị tệp Opus Big Buck Bunny đã tải xuống cục bộ cùng ảnh thu nhỏ được nhúng, tiêu đề bản nhạc và thẻ nghệ sĩ Blender](/blog/noutube-0-7-12/android-opus-cover-art.webp "Mở tệp .opus đã tải xuống trong VLC sẽ hiển thị ảnh bìa và siêu dữ liệu bản nhạc được nhúng.")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Lọc bài đăng cộng đồng theo kênh

Nếu bạn đã chặn một kênh, NouTube giờ đây sẽ ẩn cả các bài đăng cộng đồng và cuộc thăm dò ý kiến của kênh đó khỏi bảng tin YouTube của bạn bên cạnh video. Các kênh bạn đã chặn trước đó được áp dụng tự động. Để thêm kênh khác, mở **Cài đặt → Danh sách chặn → Kênh** rồi nhập tên kênh, tên người dùng hoặc URL.

## Chọn từ 26 ngôn ngữ

NouTube hiện hỗ trợ tiếng Ả Rập, Hà Lan, Estonia, Hy Lạp, Hungary, Hàn Quốc, Latvia, Thụy Điển và Thái Lan. Chọn ngôn ngữ ứng dụng tại **Cài đặt → Giao diện → Ngôn ngữ**. Bản cập nhật này cũng bổ sung các bản dịch còn thiếu cho những ngôn ngữ hiện có.

Bạn có thể đóng góp cải thiện bản dịch trên [Weblate](https://hosted.weblate.org/projects/noutube).

## Các bản sửa lỗi khác

- **Ẩn nút Hỏi Gemini** giờ đây vẫn giữ hiển thị các nút Thích và Không thích của YouTube.
- Trên Android, trình phát YouTube xử lý trực tiếp thao tác vuốt sang toàn màn hình, giúp giảm xung đột cử chỉ.
- Văn bản đã hiển thị trở lại khi bạn nhập trong hộp thoại cookie và hẹn giờ ngủ.
- **Lưu vào Ảnh** không còn bị sập trên iOS, và thanh công cụ NouTube không bị che bởi các nút điều khiển cửa sổ trên iPad.

[Cài đặt hoặc cập nhật NouTube](/vi/noutube/install/) hoặc [xem v0.7.12 trên GitHub](https://github.com/nonbili/NouTube/releases/tag/v0.7.12).
