---
title: Đồng bộ và sao lưu
description: Những gì NouTube đồng bộ giữa các thiết bị, những gì chỉ nằm trên thiết bị của bạn, và cách sao lưu, khôi phục thiết lập.
sidebar:
  order: 8.5
---
Lưu tệp sao lưu miễn phí, hoặc dùng gói trả phí tùy chọn của NouTube để đồng bộ các thiết bị. Cả hai đều không bao gồm thông tin đăng nhập, nên bạn sẽ cần đăng nhập lại vào các tài khoản trên thiết bị mới.

## Những gì được bao gồm

Bản sao lưu gồm hai tệp, một cho thư viện và một cho cài đặt.

| | Sao lưu | Đồng bộ |
| --- | --- | --- |
| Thư viện và thư mục | Tệp thư viện | Có |
| Cài đặt | Tệp cài đặt | Có |
| Kiểu và script tùy chỉnh | Tệp cài đặt | Có |
| Danh sách chặn | Tệp cài đặt | Không |
| Lịch sử xem | Không | Không |
| Hàng chờ | Không | Không |
| Tệp đã tải và thư mục tải xuống | Không | Không |
| Tên người dùng và mật khẩu proxy | Không | Không |

Các kênh trong **Bảng tin** lấy từ thư viện nên sẽ được chuyển cùng thư viện.

## Tạo bản sao lưu

**Cài đặt → Nhập & xuất**:

- **Xuất dấu trang ra tệp CSV** lưu thư viện cùng các thư mục.
- **Xuất cài đặt** lưu cài đặt, danh sách chặn, kiểu và script vào một tệp JSON.

![Trang nhập và xuất của NouTube với ba tùy chọn nhập và hai tùy chọn xuất](/screenshots/noutube/sync-and-backup/import-export.webp "Xuất cả hai tệp để sao lưu thư viện và cài đặt.")

## Khôi phục bản sao lưu

Trên cùng trang đó, dùng tùy chọn phù hợp với tệp:

- **Nhập danh sách liên kết** nhận tệp CSV. Các mục trong tệp được **thêm** vào thư viện.
- **Nhập cài đặt** nhận tệp JSON. Cài đặt, danh sách chặn, kiểu và script hiện tại sẽ bị **thay thế**.

NouTube sẽ cảnh báo nếu tệp chứa các script tùy chỉnh đang bật. Chỉ nhập những tệp bạn tin tưởng.

Để chuyển kênh đăng ký và danh sách phát từ tài khoản Google, xem [Chuyển các kênh đăng ký trên YouTube](/vi/noutube/library/#chuyển-các-kênh-đăng-ký-trên-youtube).

## Đồng bộ các thiết bị

Mở **Cài đặt → Đồng bộ hóa** và đăng nhập vào tài khoản NouTube. **Gói hiện tại** cho biết gói của bạn có bao gồm đồng bộ hay không. Sau đó, đăng nhập vào cùng tài khoản trên các thiết bị khác. Nhấn **Login NouTube** để đăng nhập. Đây là tài khoản NouTube, không phải tài khoản Google của bạn.

Các thay đổi từ mọi thiết bị sẽ được hợp nhất. Nếu hai thiết bị cùng thay đổi một mục, NouTube giữ thay đổi đã được đồng bộ và lưu một bản sao phiên bản của thiết bị này. Bạn có thể khôi phục bản sao đó từ trang **Đồng bộ hóa**.

## Chuyển sang tài khoản đồng bộ khác

Nếu thiết bị này có dữ liệu từ một tài khoản NouTube khác, quá trình đồng bộ sẽ tạm dừng cho đến khi bạn chọn:

- **Sử dụng dữ liệu của tài khoản này:** Thay thế những gì có trên thiết bị này.
- **Hợp nhất thiết bị này vào tài khoản:** Thêm những gì chỉ có trên thiết bị này vào tài khoản.

Dù bạn chọn cách nào, trước tiên NouTube đều giữ một bản sao lưu của thiết bị này. Để lưu thành tệp, nhấn **Xuất dữ liệu từ trước khi chuyển đổi**.

Để biết NouTube xử lý dữ liệu của bạn như thế nào, hãy đọc [chính sách quyền riêng tư](https://inks.page/p/privacy).
