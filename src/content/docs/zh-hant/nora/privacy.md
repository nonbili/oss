---
title: 隱私與阻擋
description: Nora 的廣告與追蹤器阻擋、連結清理、WebRTC 洩漏防護和 Proxy 設定。
sidebar:
  order: 3.7
---
Nora 預設會阻擋廣告和追蹤器、清理連結，並防止 WebRTC 洩漏 IP 位址。你也可以選擇使用 Proxy。

## 阻擋廣告和追蹤器

**設定 → 偏好設定** 中的 **開啟網路阻擋清單** 會阻擋傳送到已知廣告和追蹤伺服器的要求。它使用 EasyList、EasyPrivacy 和 Brave 的清單，預設為開啟。點一下 **更新阻擋清單** 可取得最新規則。

如果某個頁面無法正常使用，請在它的 **⋮** 選單中關閉 **阻擋此網站廣告**。在桌面版上，這個選項位於分頁的選單中。其他網站的阻擋功能會保持開啟。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">偏好設定</h2>
    <p class="screenshot-card__body">
      阻擋清單、WebRTC 和 Proxy 設定位於頁面末端。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="Nora 的「偏好設定」，其中「開啟網路阻擋清單」和「避免 WebRTC 洩漏 IP 位址」已開啟，「啟用 Proxy」已關閉" />
    </div>
  </figure>
</div>

## 移除連結中的追蹤參數

當你開啟、分享或複製連結時，Nora 會移除 `fbclid`、`igsh` 和 `utm_source` 等追蹤參數。你不需要開啟任何設定。

## 防止 WebRTC 洩漏

WebRTC 是瀏覽器通話背後的技術。即使你使用 Proxy 或 VPN，網站也可以透過它找出你的真實 IP 位址。**避免 WebRTC 洩漏 IP 位址** 可以阻止這種情況，預設為開啟。

大多數通話仍可正常使用。如果某個通話無法連線，請在 **設定 → 偏好設定** 中關閉這項設定，然後重新載入頁面。

## 使用 Proxy

在 Android 和 iOS 上，請在 **設定 → 偏好設定** 中開啟 **啟用 Proxy**，然後輸入 HTTP 或 SOCKS Proxy 的資訊。它會套用到你開啟的網站和 Feed。桌面應用程式沒有這項設定。

- 使用者名稱和密碼只會保留在你的裝置上，不會包含在備份或同步中。
- 在 Android 上，設定了使用者名稱和密碼的期間，裝置上的其他應用程式可以使用這個 Proxy 連線。
- iOS 16 僅支援 HTTP Proxy，而且只適用於 Feed。其他情況都需要 iOS 17 或以上版本。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Proxy</h2>
    <p class="screenshot-card__body">
      輸入主機和連接埠。使用者名稱和密碼為選填。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="Nora 的 Proxy 設定，包含 HTTP 和 SOCKS 類型，以及主機、連接埠、使用者名稱和密碼欄位" />
    </div>
  </figure>
</div>

## 清除網站資料

若要登出某個網站並移除其資料，請開啟該網站，然後選擇 **⋮ → 工具 → 網站資料 → 清除網站資料**。這只會影響目前的設定檔。若要清除整個設定檔的資料，請參閱[設定檔與帳號](/zh-hant/nora/profiles/)。
