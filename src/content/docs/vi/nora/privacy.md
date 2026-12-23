---
title: Quyền riêng tư và chặn
description: Chặn quảng cáo và trình theo dõi, dọn dẹp liên kết, chống rò rỉ WebRTC và thiết lập proxy trong Nora.
sidebar:
  order: 3.7
---
Theo mặc định, Nora chặn quảng cáo và trình theo dõi, dọn dẹp liên kết và ngăn rò rỉ IP qua WebRTC. Bạn có thể dùng thêm proxy nếu muốn.

## Chặn quảng cáo và trình theo dõi

**Bật danh sách chặn mạng** trong **Thiết lập → Tùy chọn** chặn các yêu cầu đến những máy chủ quảng cáo và theo dõi đã biết. Tính năng này dùng EasyList, EasyPrivacy và các danh sách của Brave, và được bật theo mặc định. Chạm vào **Cập nhật danh sách chặn** để lấy các quy tắc mới nhất.

Nếu một trang không hoạt động, hãy tắt **Chặn quảng cáo trên trang web này** trong menu **⋮** của trang đó. Trên máy tính, tùy chọn này nằm trong menu của tab. Tính năng chặn vẫn bật cho các trang web khác.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Tùy chọn</h2>
    <p class="screenshot-card__body">
      Thiết lập danh sách chặn, WebRTC và proxy nằm ở cuối trang.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="“Tùy chọn” của Nora với “Bật danh sách chặn mạng” và “Ngăn rò rỉ IP qua WebRTC” đang bật, còn “Bật proxy” đang tắt" />
    </div>
  </figure>
</div>

## Loại bỏ theo dõi khỏi liên kết

Nora loại bỏ các tham số theo dõi như `fbclid`, `igsh` và `utm_source` khi bạn mở, chia sẻ hoặc sao chép liên kết. Bạn không cần bật gì cả.

## Ngăn rò rỉ WebRTC

Các trang web có thể dùng WebRTC, công nghệ đứng sau các cuộc gọi trong trình duyệt, để tìm ra địa chỉ IP thật của bạn ngay cả khi bạn dùng proxy hoặc VPN. **Ngăn rò rỉ IP qua WebRTC** ngăn điều này và được bật theo mặc định.

Hầu hết các cuộc gọi vẫn hoạt động. Nếu một cuộc gọi không kết nối được, hãy tắt thiết lập này trong **Thiết lập → Tùy chọn** và tải lại trang.

## Dùng proxy

Trên Android và iOS, bật **Bật proxy** trong **Thiết lập → Tùy chọn** rồi nhập thông tin của proxy HTTP hoặc SOCKS. Proxy áp dụng cho các trang web bạn mở và cho Bảng tin. Ứng dụng trên máy tính không có thiết lập này.

- Tên người dùng và mật khẩu chỉ nằm trên thiết bị của bạn. Chúng không được đưa vào bản sao lưu hay đồng bộ.
- Trên Android, các ứng dụng khác trên thiết bị có thể dùng kết nối proxy trong khi tên người dùng và mật khẩu được đặt.
- iOS 16 chỉ hỗ trợ proxy HTTP và chỉ cho Bảng tin. Mọi thứ khác cần iOS 17 trở lên.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Proxy</h2>
    <p class="screenshot-card__body">
      Nhập máy chủ và cổng. Tên người dùng và mật khẩu là tùy chọn.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="Thiết lập proxy của Nora với loại HTTP và SOCKS cùng các ô nhập máy chủ, cổng, tên người dùng và mật khẩu" />
    </div>
  </figure>
</div>

## Xóa dữ liệu trang web

Để đăng xuất khỏi một trang web và xóa dữ liệu của trang đó, hãy mở trang rồi chọn **⋮ → Công cụ → Dữ liệu trang web → Xóa dữ liệu trang web**. Thao tác này chỉ ảnh hưởng đến hồ sơ hiện tại. Để xóa dữ liệu của cả hồ sơ, xem [Hồ sơ và tài khoản](/vi/nora/profiles/).
