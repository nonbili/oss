---
title: Kiểu và script tùy chỉnh
description: Ẩn bớt các phần của trang mạng xã hội và thêm CSS, JavaScript của riêng bạn trong Nora.
sidebar:
  order: 8
---
Nora có các công tắc để ẩn những thứ thường gây mất tập trung. Bạn cũng có thể thêm CSS và JavaScript của riêng mình cho bất kỳ trang web nào.

## Dùng các tùy chọn có sẵn

Mở **Thiết lập → Dịch vụ**. Các tùy chọn của mỗi trang web nằm bên dưới tên trang:

- **Facebook:** Ẩn bảng tin.
- **Reddit:** Ẩn bài đăng trò chơi, hoặc mở Reddit phiên bản cũ trên Android và iOS.
- **X:** Ẩn các tab dòng thời gian trên trang chủ, Grok, nội dung đề xuất hoặc số lượt tương tác. Bạn cũng có thể bắt đầu ở **Đang theo dõi** và hiển thị kết quả tìm kiếm mới nhất trước.

Khi bạn cài đặt Nora, chỉ có **Ẩn thanh điều hướng dưới cùng của X khi cuộn** được bật. Bạn cũng có thể tắt một trang web tại đây để bỏ trang đó khỏi trang tab mới.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Dịch vụ</h2>
    <p class="screenshot-card__body">
      Tùy chọn cho từng trang web. X có nhiều tùy chọn nhất.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/services.webp" width="1080" height="2220" alt="Thiết lập “Dịch vụ” của Nora hiển thị các công tắc dành cho X, trong đó có “Ẩn giao diện Grok trên X” và “Ẩn số lượt tương tác trên X”" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Kiểu & Script người dùng</h2>
    <p class="screenshot-card__body">
      Bật hoặc tắt các kiểu và script của riêng bạn.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/styles.webp" width="1080" height="2220" alt="Trang “Kiểu & Script người dùng” của Nora với các kiểu và script tùy chỉnh mẫu, mỗi mục có một công tắc" />
    </div>
  </figure>
</div>

## Thêm kiểu

1. Mở **Thiết lập → Kiểu & Script người dùng** và chạm vào **Thêm kiểu**.
2. Nhập tên và các trang web áp dụng trong **Mẫu máy chủ (glob)**.
3. Viết CSS, hoặc chọn **Nhập CSS** để tải từ tệp.
4. Chạm vào **Xem trước** để thử trên tab hiện tại, rồi lưu lại.

Ví dụ, đoạn CSS sau ẩn hình ảnh trong các bài đăng trên X:

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Sửa kiểu tùy chỉnh</h2>
    <p class="screenshot-card__body">
      Chọn trang web, bỏ qua một số trang và xem trước kết quả.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/style-editor.webp" width="1080" height="2220" alt="Trình chỉnh sửa kiểu tùy chỉnh của Nora với các ô nhập tên, mẫu máy chủ, đường dẫn loại trừ và CSS" />
    </div>
  </figure>
</div>

## Chọn nơi áp dụng

Phân tách nhiều mục bằng dấu phẩy.

| **Mẫu máy chủ (glob)** | Khớp với |
| --- | --- |
| `reddit.com` | `reddit.com`. Kiểu cũng khớp với `www.reddit.com`, nhưng script thì không. |
| `*.reddit.com` | Mọi tên miền phụ, chẳng hạn như `www.reddit.com` và `old.reddit.com` |

Để bỏ qua một số trang trên các trang web đó, hãy dùng **Đường dẫn loại trừ**. Nora so sánh mỗi mục với toàn bộ đường dẫn và chuỗi truy vấn của địa chỉ, và `*` khớp với bất kỳ nội dung nào:

| **Đường dẫn loại trừ** | Bỏ qua |
| --- | --- |
| `/groups/*` | Mọi trang nằm dưới `/groups/` |
| `*search_results*` | Mọi trang có `search_results` trong đường dẫn hoặc chuỗi truy vấn |

## Thêm script

Chạm vào **Thêm script** trên cùng trang đó. Script chạy một lần mỗi khi một trang khớp được tải. Chạm vào **Chạy** để thử trên tab hiện tại.

**Ghim vào thanh công cụ** thêm một nút cho script vào thanh công cụ trên các trang web khớp, để bạn chạy khi cần.

Bạn cũng có thể nhập tệp userscript. Nora đọc tên, các trang web trong `@match` và `@include`, cùng các mục loại trừ của tệp. Với `@match`, Nora chỉ dùng phần trang web, không dùng đường dẫn. Nora không cung cấp các hàm `GM_` mà một số userscript cần, nên những script đó có thể không hoạt động.

Nếu một script tiếp tục chạy trong khi bạn di chuyển trong trang web, script đó có thể gọi `noraUserScript.isExcluded()` để kiểm tra xem có nên tạm dừng trên trang hiện tại hay không.

Script có thể đọc và thay đổi mọi thứ trên các trang web khớp, kể cả tài khoản của bạn ở đó. Chỉ thêm những script bạn tin tưởng.

## Khi có thứ ngừng hoạt động

Các trang web thay đổi thường xuyên, và kiểu hoặc script có thể bị hỏng theo. Hãy tắt lần lượt từng kiểu và script để tìm nguyên nhân. Các quy tắc ngắn dành cho một trang web là dễ sửa nhất.
