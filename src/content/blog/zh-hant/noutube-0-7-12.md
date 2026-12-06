---
title: "NouTube 0.7.12 支援重新排列 Android 播放控制項"
description: "在 Android 上把播放控制項放到順手的位置，在 Opus 下載中保留封面圖，並提供 26 種應用程式語言可供選擇。"
date: 2026-12-06
product: noutube
---

在 NouTube 0.7.12 中，你可以將**播放速度**與**影片畫質**放到 Android 工具列的最前面，觀看影片時隨手就能操作。這次更新也為 Android 的 Opus 下載加入了封面圖，並讓 NouTube 支援多達 26 種語言。

## 讓播放控制項觸手可及

在 Android 上，開啟**設定 → 外觀 → 工具列按鈕**。將**播放速度**與**影片畫質**拖曳到清單最上方，觀看影片時它們就會優先顯示在工具列前端。**睡眠定時器**、**播放佇列**與**已釘選指令碼**也能在同一個清單中重新排序。

在工具列上左右滑動即可使用更多按鈕。淡出邊緣會提示還有更多按鈕可以捲動。預設情況下，播放控制項位於尾端，因此在播放控制項顯示或隱藏時，你的導覽按鈕位置不會跟著移動。

![Android 外觀設定，工具列按鈕下的前兩列已開啟播放速度與影片畫質，右側顯示拖曳控點](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "將播放速度與影片畫質拖曳到工具列按鈕清單最上方。")
![以直向播放 Big Buck Bunny 的 NouTube 觀看頁面，工具列最前端顯示 1x 速度與自動畫質，可捲動按鈕的尾端帶有淡出效果](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "速度與畫質優先顯示在觀看頁面的工具列上，淡出邊緣提示還有更多按鈕可以捲動。")

## 在 Opus 下載中保留封面圖

在 Android 上下載 Opus 格式的音訊時，NouTube 會將曲目中繼資料與影片縮圖嵌入 `.opus` 檔案中。相容的音訊播放器開啟檔案時即可顯示標題與封面圖。

![VLC 音訊播放器顯示本機下載的 Big Buck Bunny Opus 檔案，包含嵌入的縮圖封面、曲目標題與 Blender 演出者標籤](/blog/noutube-0-7-12/android-opus-cover-art.webp "在 VLC 中開啟下載的 .opus 檔案即可顯示嵌入的封面圖與曲目中繼資料。")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## 依頻道過濾社群貼文

如果你已經封鎖某個頻道，NouTube 現在除了隱藏其影片外，也會從你的 YouTube 動態中隱藏該頻道的社群貼文與投票。既有的頻道封鎖項目會自動套用。若要新增其他頻道，請開啟**設定 → 封鎖名單 → 頻道**，並輸入頻道名稱、代碼或網址。

## 提供 26 種語言

NouTube 現已支援阿拉伯文、荷蘭文、愛沙尼亞文、希臘文、匈牙利文、韓文、拉脫維亞文、瑞典文與泰文。你可以在**設定 → 外觀 → 語言**中選擇應用程式語言。本次更新也補齊了現有語言缺少的翻譯。

歡迎在 [Weblate](https://hosted.weblate.org/projects/noutube) 上協助改進翻譯。

## 其他修正

- **隱藏「詢問 Gemini」按鈕**現在不會再隱藏 YouTube 的喜歡與不喜歡按鈕。
- 在 Android 上，由 YouTube 播放器直接處理滑動進入全螢幕的手勢，減少手勢衝突。
- 在 Cookie 與睡眠定時器對話方塊中輸入時，文字再次正常顯示。
- **儲存至「照片」**在 iOS 上不再當機，且 iPad 上的 NouTube 工具列不再與視窗控制項重疊。

[安裝或更新 NouTube](/zh-hant/noutube/install/)或[在 GitHub 上查看 v0.7.12](https://github.com/nonbili/NouTube/releases/tag/v0.7.12)。
