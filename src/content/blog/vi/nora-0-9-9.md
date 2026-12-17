---
title: 'Nora 0.9.9 đưa danh sách tab về trong tầm ngón tay cái trên Android'
description: 'Chuyển tab từ cạnh dưới màn hình, bỏ qua các trang cụ thể trong kiểu dáng và tập lệnh tùy chỉnh, và tìm kiếm Xueqiu từ tab mới.'
date: 2026-12-17
product: nora
---

Chạm vào số lượng tab trên điện thoại Android và danh sách tab của bạn sẽ trượt lên từ cạnh dưới màn hình. Nora mở danh sách ngay tại tab hiện tại, với nút **+** và **Đóng tất cả** luôn hiển thị khi bạn cuộn. Chạm vào một tab để chuyển, hoặc vuốt xuống từ đầu danh sách để đóng lại.

![Trình chuyển tab của Nora trên Android hiển thị Wikipedia, GitHub và tab Nonbili OSS đang được chọn trong bảng trượt ở cạnh dưới màn hình](/blog/nora-0-9-9/tab-switcher.webp "Tab hiện tại được làm nổi bật trong danh sách.")

Bạn cũng muốn các lối tắt trên tab mới nằm trong tầm tay? Hãy bật **Chế độ một tay** trong **Thiết lập → Giao diện → Thanh công cụ**. Tùy chọn này trước đây nằm trong trình chuyển tab. Giờ đây nó di chuyển các lối tắt xuống phía dưới mà không giới hạn chiều cao của danh sách tab.

## Bỏ qua các trang cụ thể trong kiểu dáng và tập lệnh tùy chỉnh

Một kiểu dáng tùy chỉnh giúp bài viết dễ đọc hơn đôi khi lại ép các trang nhóm và kết quả tìm kiếm vào một cột hẹp. Giờ đây bạn có thể loại trừ các trang đó.

Mở kiểu dáng trong **Thiết lập → Kiểu dáng & Tập lệnh người dùng** rồi nhập `/groups/*, *search_results*` vào mục **Đường dẫn loại trừ**. Nora đối chiếu từng mẫu phân cách bằng dấu phẩy với đường dẫn và chuỗi truy vấn của trang. Ký tự `*` khớp với bất kỳ đoạn văn bản nào.

- `/groups/*` bỏ qua mọi trang nằm dưới `/groups/`, chẳng hạn như `/groups/42/`.
- `*search_results*` bỏ qua mọi trang có `search_results` ở bất kỳ đâu trong đường dẫn hoặc chuỗi truy vấn, chẳng hạn như `/browse?view=search_results`.

![Trình chỉnh sửa kiểu dáng tùy chỉnh của Nora với example.com trong Mẫu tên miền và /groups/\*, \*search_results\* trong Đường dẫn loại trừ](/blog/nora-0-9-9/exclude-paths.webp "Phân tách nhiều ngoại lệ bằng dấu phẩy.")

Nora gỡ bỏ kiểu dáng khi bạn truy cập một trang bị loại trừ và áp dụng lại khi bạn rời đi, ngay cả khi trang web chuyển trang mà không tải lại.

Tập lệnh tùy chỉnh cũng có cùng trường **Đường dẫn loại trừ**. Nora sẽ không khởi chạy tập lệnh trên một trang bị loại trừ. Nếu tập lệnh của bạn tiếp tục chạy khi chuyển giữa các trang, nó có thể gọi `noraUserScript.isExcluded()` để quyết định thời điểm tạm dừng.

Đối với kiểu dáng, nhập `example.com` vào **Mẫu tên miền** giờ đây cũng bao gồm cả `www.example.com`. Tính năng **Xem trước** cũng cảnh báo nếu kiểu dáng sẽ không duy trì hoạt động do đang bị tắt, tên miền không khớp hoặc trang nằm trong danh sách loại trừ.

## Thêm Xueqiu vào tab mới

Bạn có thể bật riêng lối tắt và tìm kiếm. Cả hai đều tắt theo mặc định.

- Trong **Thiết lập → Dịch vụ**, bật **Xueqiu** để thêm vào lối tắt trên tab mới.
- Trong **Thiết lập → Tìm kiếm**, bật **Xueqiu** để tìm kiếm trực tiếp trên trang từ tab mới.

## Những thay đổi khác

- **X** — Khi bật tính năng chặn quảng cáo, Nora giờ đây lọc quảng cáo trên cả phiên bản mới và phiên bản cũ của giao diện web X.
- **Android** — Trên các trang có nhiều hình ảnh, nhấn giữ đôi khi lưu nhầm ảnh khác. Nora giờ đây lưu đúng hình ảnh bạn đã chạm.
- **iPadOS** — Thanh công cụ giờ đây căn thẳng hàng với các nút điều khiển cửa sổ mà không chồng lên chúng.
- **Ngôn ngữ** — Tiếng Nhật, tiếng Hà Lan, tiếng Thái và tiếng Ba Tư nâng tổng số ngôn ngữ của Nora lên 26. Bản phát hành này cũng sửa các bản dịch hiện có và bổ sung các chuỗi còn thiếu. Chọn ngôn ngữ trong **Thiết lập → Giao diện → Ngôn ngữ** hoặc [giúp dịch Nora trên Weblate](https://hosted.weblate.org/projects/nora).

[Xem các thay đổi trên GitHub](https://github.com/nonbili/Nora/compare/v0.9.8...v0.9.9).

## Tải Nora

[Cài đặt hoặc cập nhật Nora](/vi/nora/install/), hoặc khám phá [tài liệu Nora](/vi/nora/) để tìm hiểu thêm.
