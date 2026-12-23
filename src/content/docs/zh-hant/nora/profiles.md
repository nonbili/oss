---
title: 設定檔與帳號
description: 使用 Nora 設定檔在同一個網站上使用多個帳號、讓每個網站使用獨立的工作階段，以及不登入就能瀏覽。
sidebar:
  order: 3.6
---
每個設定檔都有自己的 Cookie 和網站資料。在一個設定檔中登入一個帳號，在另一個設定檔中登入另一個帳號，兩者都會保持登入狀態。你也可以讓某個設定檔保持未登入。

## 新增設定檔

開啟 **設定 → 設定檔與工作階段**，然後點一下 **+**。為設定檔設定名稱和顏色，方便你分辨它的分頁。

每個設定檔旁的 **⋮** 選單提供以下操作：

- **編輯：** 變更名稱或顏色。
- **匯出設定檔 cookies：** 將設定檔的 Cookie 儲存為檔案。檔案中可能含有登入工作階段，請妥善保管，不要外流。
- **清除資料：** 登出這個設定檔中的所有網站，並關閉它的分頁。
- **刪除：** 移除設定檔及其資料和分頁。Default 設定檔無法刪除。

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">設定檔與工作階段</h2>
    <p class="screenshot-card__body">
      你的設定檔，下方是工作階段設定。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="Nora 的「設定檔與工作階段」設定，顯示四個設定檔、「一站一設定檔」和「隱藏登入提示」" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">選擇設定檔</h2>
    <p class="screenshot-card__body">
      在新分頁頂端選擇設定檔，然後開啟網站。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="Nora 的新分頁，網站清單上方顯示「自動」、Default、Work 和 Personal 設定檔" />
    </div>
  </figure>
</div>

## 為分頁選擇設定檔

- **新分頁：** 開啟網站之前，先在頁面頂端選擇設定檔。
- **已開啟的分頁：** 從 **⋮** 選單選擇 **在設定檔中重新開啟**。在桌面版上，這個選項位於分頁的選單中。
- **頁面上的連結：** 長按連結，然後選擇 **在設定檔中開啟**。

從分頁開啟的連結會繼續使用該分頁的設定檔。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">在設定檔中重新開啟</h2>
    <p class="screenshot-card__body">
      將目前頁面切換到另一個帳號。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="Nora 的「在設定檔中重新開啟分頁」視窗，為一個 Bluesky 頁面選取了 Default" />
    </div>
  </figure>
</div>

## 自動隔離每個網站

在 **設定 → 設定檔與工作階段** 中開啟 **一站一設定檔**，即可讓每個網站使用獨立的工作階段，不必自己建立設定檔。這項設定預設為關閉。

開啟後，新分頁會使用 **自動**。從某個網站開啟的連結會留在該網站的工作階段中，即使它連往另一個網站也一樣。你仍然可以為任何分頁選擇自己的設定檔。

點一下 **管理自動設定檔** 可查看這些工作階段，並刪除不再需要的項目。刪除某個工作階段會將你登出對應的網站。

## 不登入就能瀏覽

在 **設定 → 設定檔與工作階段** 中開啟 **隱藏登入提示**。Nora 會新增一個 Anonymous 設定檔，隱藏 Facebook、Instagram、Threads、Tumblr 和 X 上的登入及「在應用程式中開啟」提示。你的其他設定檔不會改變。

在這個設定檔中，Instagram 會以桌面版網站開啟，因此你可以持續捲動瀏覽公開帳號的貼文並播放它們。如果某個網站這樣使用時效果不佳，請在它的 **⋮** 選單中關閉 **隱藏此網站的登入提示**。

若要尋找公開貼文，請開啟 **⋮ → 工具 → 搜尋**，然後使用 **搜尋公開貼文**。它會透過 DuckDuckGo 一次搜尋一個網路。

這個模式只會隱藏提示，不會隱藏你的 IP 位址，也無法讓你查看私人帳號。

## 使用 Cookie 登入

有些網站不允許在應用程式內登入。遇到這種情況時，可以從桌面瀏覽器複製你的工作階段：

1. 在電腦上登入該網站。然後從瀏覽器的開發人員工具複製頁面要求的 `Cookie` 標頭，或使用瀏覽器擴充功能匯出 `cookies.txt` 檔案。
2. 在 Nora 的分頁中開啟同一個網站。
3. 開啟 **⋮ → 工具 → 網站資料**，然後點一下 **注入 Cookie**。
4. 選擇設定檔，然後貼上標頭或匯入檔案。

任何取得這些 Cookie 的人都能使用你的帳號。請勿分享它們，並在用完後刪除副本。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">網站資料</h2>
    <p class="screenshot-card__body">
      匯出、注入或清除目前開啟網站的 Cookie。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="Nora 的「網站資料」工具，包含「匯出 cookies.txt」、「注入 Cookie」和「清除網站資料」按鈕" />
    </div>
  </figure>
</div>
