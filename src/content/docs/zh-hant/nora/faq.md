---
title: 常見問題（FAQ）
description: Nora 常見問題的解答。
sidebar:
  order: 9
---
## Nora 可以開啟其他應用程式中的 Instagram 或 Facebook 連結嗎？

可以，僅限 Android。如果連結沒有在 Nora 中開啟：

- 在 Android 的應用程式設定中開啟 Nora 的頁面，選擇 `Open by default`，然後允許支援的連結。
- 如果連結仍由官方應用程式開啟，請關閉官方應用程式的支援連結，或是停用或解除安裝它。

請參閱[支援的網址](/zh-hant/nora/supported-services/)。

## 為什麼我無法登入某個網站？

有些網站會阻擋在應用程式內登入，使用 Google 帳號時尤其如此。請先試試使用者名稱和密碼。如果不行，請從桌面瀏覽器複製 Cookie，然後[使用 Cookie 登入](/zh-hant/nora/profiles/)。

## 如何在同一個網站使用兩個帳號？

為每個帳號建立一個設定檔。請參閱[設定檔與帳號](/zh-hant/nora/profiles/)。

## 頁面顯示異常或無法載入，該怎麼辦？

1. 重新載入頁面。
2. 在 **⋮** 選單中關閉 **阻擋此網站廣告**。
3. 關閉你的[自訂樣式與腳本](/zh-hant/nora/customization/)。
4. 在 **⋮** 選單中切換到桌面版網站。
5. 透過 **⋮ → 工具 → 網站資料 → 清除網站資料** 清除該網站的資料。這會將你登出該網站。

有些人嘗試這些步驟後，仍會在 Instagram 上看到錯誤頁面。請關注 [issue #147](https://github.com/nonbili/Nora/issues/147) 以了解最新進展。

## 如何下載圖片或影片？

長按圖片即可看到下載選項。Nora 可以下載 Facebook、Instagram、TikTok 和 X 的影片。在 Android 和桌面版上，你也可以在 **⋮ → 工具** 中貼上連結。

## 可以使用 uBlock Origin 或 Dark Reader 等瀏覽器擴充功能嗎？

不行，但 Nora 內建[廣告阻擋](/zh-hant/nora/privacy/)，也支援[自訂樣式與腳本](/zh-hant/nora/customization/)。如果你想在自己的瀏覽器中搭配擴充功能開啟社群網站，可以試試我們的書籤啟動器 [Nori](/zh-hant/nori/)。

## 可以限制我使用社群網路的時間嗎？

可以。開啟 **設定 → 用量限額**，設定 PIN 碼，然後為特定網路或整個應用程式新增每日限額。時間用完後，Nora 會將其封鎖到午夜，除非你輸入 PIN 碼。

## 我應該在哪裡回報錯誤或請求功能？

請使用 [GitHub Issues](https://github.com/nonbili/Nora/issues)。
