---
title: 自訂樣式與腳本
description: 在 Nora 中隱藏社群網站的部分內容，並加入你自己的 CSS 和 JavaScript。
sidebar:
  order: 8
---
Nora 提供了一些開關，可隱藏常見的干擾內容。你也可以為任何網站加入自己的 CSS 和 JavaScript。

## 使用內建選項

開啟 **設定 → 服務**。每個網站的選項會顯示在其名稱下方：

- **Facebook：** 隱藏動態消息。
- **Reddit：** 隱藏遊戲貼文，或在 Android 和 iOS 上開啟舊版 Reddit。
- **X：** 隱藏首頁時間軸的分頁標籤、Grok、推薦內容或互動次數。你也可以預設從 **正在跟隨** 開始瀏覽，並優先顯示最新的搜尋結果。

安裝 Nora 後，只有 **捲動時隱藏 X 底部導覽列** 是開啟的。你也可以在這裡關閉某個網站，將它從新分頁中移除。

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">服務</h2>
    <p class="screenshot-card__body">
      各個網站的選項，其中 X 的選項最多。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/services.webp" width="1080" height="2220" alt="Nora 的「服務」設定，顯示 X 的各項開關，包括「隱藏 X 的 Grok 介面」和「隱藏 X 的互動次數」" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">使用者樣式與腳本</h2>
    <p class="screenshot-card__body">
      開啟或關閉你自己的樣式和腳本。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/styles.webp" width="1080" height="2220" alt="Nora 的「使用者樣式與腳本」頁面，列出範例自訂樣式和腳本，每一項都有開關" />
    </div>
  </figure>
</div>

## 新增樣式

1. 開啟 **設定 → 使用者樣式與腳本**，然後點一下 **新增樣式**。
2. 輸入名稱，並在 **主機比對規則** 中填入適用的網站。
3. 撰寫 CSS，或選擇 **匯入CSS** 來載入檔案。
4. 點一下 **預覽** 在目前分頁中試用，然後儲存。

例如，下面的 CSS 會隱藏 X 貼文中的圖片：

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">編輯自訂樣式</h2>
    <p class="screenshot-card__body">
      選擇網站、略過部分頁面，並預覽結果。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/style-editor.webp" width="1080" height="2220" alt="Nora 的自訂樣式編輯器，包含名稱、主機比對規則、排除路徑和 CSS 欄位" />
    </div>
  </figure>
</div>

## 選擇適用範圍

多個項目之間請用半形逗號分隔。

| **主機比對規則** | 符合範圍 |
| --- | --- |
| `reddit.com` | `reddit.com`。樣式也會套用到 `www.reddit.com`，但腳本不會。 |
| `*.reddit.com` | 所有子網域，例如 `www.reddit.com` 和 `old.reddit.com` |

若要略過這些網站上的部分頁面，請使用 **排除路徑**。Nora 會將每個項目與網址的完整路徑和查詢字串比對，`*` 可代表任意內容：

| **排除路徑** | 略過範圍 |
| --- | --- |
| `/groups/*` | `/groups/` 底下的所有頁面 |
| `*search_results*` | 路徑或查詢字串中含有 `search_results` 的所有頁面 |

## 新增腳本

在同一個頁面點一下 **新增腳本**。每次載入符合的頁面時，腳本會執行一次。點一下 **執行** 可在目前分頁中試用。

**釘選至工具列** 會在符合的網站上，於工具列加入該腳本的按鈕，讓你在需要時執行。

你也可以匯入使用者腳本檔案。Nora 會讀取它的名稱、`@match` 和 `@include` 網站，以及排除項目。對於 `@match`，Nora 只使用網站部分，不使用路徑。Nora 不提供某些使用者腳本所需的 `GM_` 函式，因此這些腳本可能無法運作。

如果腳本會在你瀏覽網站的不同頁面時持續執行，它可以呼叫 `noraUserScript.isExcluded()`，檢查是否應在目前頁面暫停。

腳本可以讀取和變更所符合網站上的所有內容，包括你在該網站的帳號。請只加入你信任的腳本。

## 如果無法正常運作

網站經常變動，樣式或腳本可能會因此失效。請逐一關閉你的樣式和腳本，找出原因。只針對一個網站的簡短規則最容易修正。
