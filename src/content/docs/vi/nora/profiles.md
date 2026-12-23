---
title: Hồ sơ và tài khoản
description: Dùng nhiều tài khoản trên cùng một trang web với hồ sơ Nora, tách phiên riêng cho từng trang web và duyệt mà không cần đăng nhập.
sidebar:
  order: 3.6
---
Mỗi hồ sơ có cookie và dữ liệu trang web riêng. Đăng nhập một tài khoản trong hồ sơ này và một tài khoản khác trong hồ sơ thứ hai, cả hai sẽ luôn được giữ đăng nhập. Bạn cũng có thể để một hồ sơ không đăng nhập.

## Thêm hồ sơ

Mở **Thiết lập → Hồ sơ & Phiên** và chạm vào **+**. Đặt tên và màu cho hồ sơ để bạn dễ phân biệt các tab của hồ sơ đó.

Menu **⋮** bên cạnh mỗi hồ sơ có các thao tác sau:

- **Sửa:** Thay đổi tên hoặc màu.
- **Xuất cookie của hồ sơ:** Lưu cookie của hồ sơ thành tệp. Tệp có thể chứa phiên đăng nhập, vì vậy hãy giữ kín.
- **Xóa dữ liệu:** Đăng xuất khỏi mọi trang web trong hồ sơ này và đóng các tab của hồ sơ.
- **Xóa:** Xóa hồ sơ cùng dữ liệu và các tab của hồ sơ. Không thể xóa hồ sơ Default.

![Thiết lập “Hồ sơ & Phiên” của Nora với bốn hồ sơ, “Mỗi trang web một hồ sơ” và “Ẩn lời nhắc đăng nhập”](/screenshots/nora/profiles/settings.webp "Các hồ sơ của bạn, bên dưới là thiết lập phiên.")
![Trang tab mới của Nora với các hồ sơ “Tự động”, Default, Work và Personal phía trên danh sách trang web](/screenshots/nora/profiles/new-tab.webp "Chọn một hồ sơ ở đầu tab mới, rồi mở một trang web.")

## Chọn hồ sơ cho tab

- **Tab mới:** Chọn một hồ sơ ở đầu trang trước khi bạn mở trang web.
- **Tab đang mở:** Chọn **Mở lại trong hồ sơ** từ menu **⋮**. Trên máy tính, tùy chọn này nằm trong menu của tab.
- **Liên kết trên trang:** Nhấn giữ liên kết và chọn **Mở trong hồ sơ**.

Các liên kết bạn mở từ một tab sẽ giữ nguyên hồ sơ của tab đó.

![Cửa sổ “Mở lại tab trong hồ sơ” của Nora, với Default được chọn cho một trang Bluesky](/screenshots/nora/profiles/reopen.webp "Chuyển trang hiện tại sang tài khoản khác.")

## Tự động tách riêng từng trang web

Bật **Mỗi trang web một hồ sơ** trong **Thiết lập → Hồ sơ & Phiên** để mỗi trang web có phiên riêng mà bạn không cần tự tạo hồ sơ. Tùy chọn này tắt theo mặc định.

Khi đó, các tab mới sẽ dùng **Tự động**. Liên kết mở từ một trang web sẽ ở lại trong phiên của trang web đó, kể cả khi liên kết dẫn đến trang web khác. Bạn vẫn có thể chọn một hồ sơ của riêng mình cho bất kỳ tab nào.

Chạm vào **Quản lý hồ sơ tự động** để xem các phiên này và xóa những phiên bạn không còn cần. Khi xóa một phiên, bạn sẽ bị đăng xuất khỏi trang web đó.

## Duyệt mà không cần đăng nhập

Bật **Ẩn lời nhắc đăng nhập** trong **Thiết lập → Hồ sơ & Phiên**. Nora sẽ thêm một hồ sơ Anonymous để ẩn lời nhắc đăng nhập và mở trong ứng dụng trên Facebook, Instagram, Threads, Tumblr và X. Các hồ sơ khác của bạn không thay đổi.

Trong hồ sơ này, Instagram mở dưới dạng trang web cho máy tính, nên bạn có thể tiếp tục cuộn qua các bài viết của tài khoản công khai và phát chúng. Nếu một trang web hoạt động không tốt theo cách này, hãy tắt **Ẩn lời nhắc đăng nhập trên trang web này** trong menu **⋮** của trang đó.

Để tìm bài viết công khai, mở **⋮ → Công cụ → Tìm kiếm** và dùng **Tìm bài viết công khai**. Tính năng này tìm trên từng mạng một thông qua DuckDuckGo.

Chế độ này chỉ ẩn các lời nhắc. Nó không ẩn địa chỉ IP của bạn và không giúp xem được các tài khoản riêng tư.

## Đăng nhập bằng cookie

Một số trang web không cho bạn đăng nhập bên trong ứng dụng. Trong trường hợp đó, hãy sao chép phiên của bạn từ trình duyệt trên máy tính:

1. Trên máy tính, đăng nhập vào trang web. Sau đó sao chép tiêu đề `Cookie` của yêu cầu tải trang từ công cụ dành cho nhà phát triển của trình duyệt, hoặc xuất tệp `cookies.txt` bằng tiện ích mở rộng của trình duyệt.
2. Trong Nora, mở cùng trang web đó trong một tab.
3. Mở **⋮ → Công cụ → Dữ liệu trang web** và chạm vào **Chèn cookie**.
4. Chọn một hồ sơ, rồi dán tiêu đề hoặc nhập tệp.

Bất kỳ ai có các cookie này đều có thể dùng tài khoản của bạn. Đừng chia sẻ chúng, và hãy xóa các bản sao khi bạn đã xong.

![Công cụ “Dữ liệu trang web” của Nora với các nút “Xuất cookies.txt”, “Chèn cookie” và “Xóa dữ liệu trang web”](/screenshots/nora/profiles/site-data.webp "Xuất, chèn hoặc xóa cookie của trang web đang mở.")
