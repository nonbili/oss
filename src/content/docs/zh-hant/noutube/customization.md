---
title: 自訂樣式與腳本
description: 在 NouTube 中為 YouTube 和 YouTube Music 加入你自己的 CSS 和 JavaScript。
sidebar:
  order: 8
---
NouTube 提供了一些開關，可隱藏 Shorts、留言以及 YouTube 的其他部分。相關說明請參閱[播放與無干擾觀看](/zh-hant/noutube/playback/)。至於其他內容，你可以在 **設定 → 使用者樣式與腳本** 中加入自己的 CSS 和 JavaScript。

## 新增樣式

1. 點一下 **新增樣式**，然後輸入名稱。
2. 撰寫 CSS，或點一下資料夾按鈕來載入檔案。
3. 點一下 **儲存**。

例如，下面的 CSS 會將影片縮圖變成灰色：

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

樣式會同時套用到 YouTube 和 YouTube Music。YouTube 在手機和電腦上使用不同的頁面，因此為其中一種撰寫的樣式在另一種上可能無效。

## 新增腳本

1. 點一下 **新增腳本**，然後輸入名稱。
2. 撰寫 JavaScript，或點一下資料夾按鈕來載入檔案。
3. 點一下 **執行** 在目前頁面上試用，然後點一下 **儲存**。

例如，下面的腳本會捲動回頁面頂端：

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

每個腳本有兩個選項：

- **釘選至工具列：** 在工具列加入一個按鈕，讓你在需要時執行腳本。如果釘選了多個腳本，該按鈕會開啟一份清單。
- **在文件載入初期執行：** 在頁面建構之前執行腳本。適用於需要在 YouTube 載入前進行變更的腳本。桌面版目前尚未提供此選項。

已開啟的腳本也會在每次載入頁面時執行，包括已釘選的腳本。從一部影片前往另一部影片通常不會載入新頁面，因此腳本不會再次執行。

![NouTube 的自訂樣式編輯器，其中的樣式名為 Gray thumbnails](/screenshots/noutube/customization/style-editor.webp "樣式只需要一個名稱和一些 CSS。")
![NouTube 的自訂腳本編輯器，其中的腳本名為 Back to top，已釘選至工具列](/screenshots/noutube/customization/script-editor.webp "儲存之前，先用「執行」試用腳本。")

## 匯入使用者腳本

載入使用者腳本檔案時，NouTube 會讀取它的名稱和執行時機。NouTube 會忽略 `@match` 規則，因此腳本在 YouTube 和 YouTube Music 上都會執行。NouTube 不提供某些使用者腳本所需的 `GM_` 函式，因此這些腳本可能無法運作。

腳本可以讀取和變更 YouTube 上的所有內容；如果你已登入，也包括你的帳號。請只加入你信任的腳本。

## 備份樣式和腳本

**設定 → 匯入與匯出** 中的 **匯出設定** 會將你的樣式和腳本與設定一起儲存。請參閱[同步與備份](/zh-hant/noutube/sync-and-backup/)。

## 如果無法正常運作

YouTube 經常變動，樣式或腳本可能會因此失效。請使用 **使用者樣式與腳本** 中的開關逐一關閉它們，找出原因。簡短的規則最容易修正。
