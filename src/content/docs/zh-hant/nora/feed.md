---
title: Feed
description: 使用 Nora 內建的 Feed 閱讀器，在一條依時間排序的時間軸中追蹤多個社群網路的帳號。
sidebar:
  order: 3.5
---
Feed 會從八個社群網路收集你所選帳號的新貼文，並由新到舊顯示。其中許多帳號不必登入就能追蹤。

Feed 可在 Android、iOS 和桌面版上使用。你可以從新分頁或 Nora 的 **⋮** 選單開啟。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Feed</h2>
    <p class="screenshot-card__body">
      集中顯示所有來源的貼文。圓點表示你還沒看過的貼文。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/timeline.webp" width="1080" height="2220" alt="Nora 的 Feed 在一條時間軸中顯示來自 Bluesky 和 Mastodon 帳號的貼文" />
    </div>
  </figure>
</div>

## 可以追蹤的內容

在 Nora 中，你追蹤的每個帳號或社群都稱為 **來源**。

| 網路 | 來源 |
| --- | --- |
| Bluesky、Instagram、Threads、TikTok、X | 個人檔案 |
| Mastodon | 任何伺服器上的個人檔案 |
| Reddit | Subreddit 和使用者個人檔案 |
| Facebook | 粉絲專頁、個人檔案和社團 |

大多數 Facebook 個人檔案以及所有社團，只會向已登入的帳號顯示貼文。請參閱[使用你的登入帳號](#使用你的登入帳號)。

## 新增來源

**從頁面新增：** 在分頁中開啟個人檔案或社群，然後從 **⋮** 選單選擇 **追蹤 @…**。在桌面版上，**追蹤 @…** 位於分頁的選單中。再選一次即可停止追蹤。

**透過連結新增：** 在 Feed 中點一下頂端的時間軸名稱，然後選擇 **新增來源**。每行貼上一個個人檔案連結，Nora 會在新增前顯示辨識出哪些連結。

**從檔案新增：** 從同一個選單開啟 **管理來源**，然後選擇 **⋮ → 匯入來源…**。你可以匯入 OPML 檔案，或每行包含一個個人檔案連結的 `.txt` 檔案。OPML 資料夾會變成時間軸。只會匯入上述網路的連結，其他 RSS 訂閱來源會略過。

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">追蹤</h2>
    <p class="screenshot-card__body">
      追蹤目前分頁中開啟的個人檔案。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/watch-menu.webp" width="1080" height="2220" alt="Bluesky 個人檔案上的 Nora 三點選單，其中「追蹤 @bsky.app」為關閉狀態" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">新增來源</h2>
    <p class="screenshot-card__body">
      一次貼上多個個人檔案連結。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/add-sources.webp" width="1080" height="2220" alt="「新增來源」對話框，貼上的三個連結已辨識為 Bluesky、Mastodon 和 Reddit 來源" />
    </div>
  </figure>
</div>

## 用時間軸整理來源

用時間軸把朋友、新聞和興趣分開。點一下 Feed 頂端的時間軸名稱即可切換，也可以選擇 **新增時間軸** 來建立一條。

一個來源一次只屬於一條時間軸。將它加入另一條時間軸，就會移到那裡。**所有來源** 一律顯示全部內容。

在 **時間軸設定** 中，你可以變更時間軸的名稱、表情符號、來源、通知和檢查頻率。刪除時間軸後，其中的來源仍會保留在 **所有來源** 中。

若要從新分頁直接開啟某條時間軸，請先切換到該時間軸，再從時間軸選單選擇 **釘選至新分頁**。

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">時間軸選單</h2>
    <p class="screenshot-card__body">
      切換時間軸、新增來源或開啟設定。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/timeline-menu.webp" width="1080" height="2220" alt="Feed 的時間軸選單，列出「所有來源」、Design、Tech 和 Visuals，下方是來源和設定操作" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">時間軸設定</h2>
    <p class="screenshot-card__body">
      勾選要放進這條時間軸的來源。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/timeline-settings.webp" width="1080" height="2220" alt="Design 時間軸的「時間軸設定」，通知已開啟，檢查間隔為 30 分鐘，並勾選了三個來源" />
    </div>
  </figure>
</div>

## 閱讀貼文與瀏覽媒體

- **開啟原始貼文：** 點一下貼文即可在原網站開啟，你可以在那裡閱讀回覆或進行互動。
- **只看一個來源：** 點一下作者的名稱或大頭貼，或從頂端的一排來源中選擇。
- **只看媒體：** 點一下格狀按鈕，只顯示含有相片或影片的貼文。每條時間軸都會記住這項選擇。
- **儲存媒體：** 以全螢幕開啟相片或影片來儲存，或從貼文的 **⋮** 選單選擇 **儲存媒體**。
- **縮放：** 在行動版上以雙指縮放，在桌面版上按住 `Ctrl`/`Cmd` 並捲動。

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">相片和影片</h2>
    <p class="screenshot-card__body">
      格狀檢視只會顯示含有媒體的貼文。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/media-grid.webp" width="1080" height="2220" alt="Feed 以三欄格狀檢視顯示相片和影片貼文" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">單一來源</h2>
    <p class="screenshot-card__body">
      點一下帳號名稱旁的箭頭，查看上次檢查的時間。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/source-details.webp" width="1080" height="2220" alt="只顯示一個 Bluesky 來源的 Feed，其中列出上次檢查、最新貼文、檢查間隔、帳號和通知狀態" />
    </div>
  </figure>
</div>

## 選擇檢查和通知的時機

Nora 預設每小時檢查一次各個來源。你可以透過 **檢查間隔** 選擇從每 15 分鐘到每天一次的頻率。

通知預設為關閉。你可以透過 **有新貼文時通知我** 開啟。

這兩項都可以在三個層級設定，並以範圍最具體的設定為準：

1. **單一來源：** 在 Feed 中選取該來源，然後開啟它的 **⋮** 選單。
2. **單一時間軸：** 開啟 **時間軸設定**。
3. **全部：** 開啟 **全域 Feed 設定**。

在 Android 和 iOS 上，背景檢查的時間由系統決定，因此貼文和通知可能會延遲送達。TikTok 來源只會在 Nora 開啟時檢查。在桌面版上，只要 Nora 正在執行就會檢查，即使視窗已最小化。

## 使用你的登入帳號

**全域 Feed 設定** 中的 **使用我的登入帳號** 預設為開啟。如果你在某個 [Nora 設定檔](/zh-hant/nora/features/#帳號隔離)中登入了 X、Instagram、Reddit 或 Facebook，Feed 會使用該帳號檢查同一網路上的來源。這樣更新會更可靠，但網站能看到你追蹤了哪些帳號。

如果你有多個設定檔，可以為每個網路選擇要使用的設定檔。關閉 **使用我的登入帳號** 後，所有檢查都不會使用帳號。匿名設定檔一律不會使用。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">全域 Feed 設定</h2>
    <p class="screenshot-card__body">
      所有來源的預設值，以及每個網路要使用的帳號。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/feed-settings.webp" width="1080" height="2220" alt="「全域 Feed 設定」，包含檢查間隔、每個來源保留的貼文數、「使用我的登入帳號」，以及每個網路的帳號選擇" />
    </div>
  </figure>
</div>

## 如果某個來源停止更新

在 Feed 中選取該來源，點一下帳號名稱旁的箭頭，查看上次檢查的時間和錯誤訊息。

- **網站要求登入：** 在任一 Nora 設定檔中登入該網站，並讓 **使用我的登入帳號** 保持開啟。
- **網站要求放慢速度：** Nora 會在一小時後重試。拉長 **檢查間隔** 可以減少這種情況。
- **Instagram 仍然失敗：** 將 **從 imginn 讀取 Instagram** 設為 **Instagram 失敗時** 或 **優先使用，其次為 Instagram**。這個方式只在 Nora 開啟時有效，而且 imginn 可能會要求你確認自己不是機器人。
- **X 仍然失敗：** 將 **從 Nitter 讀取 X** 設為 **X 失敗時** 或 **優先使用，其次為 X**，然後新增至少一個 Nitter 執行個體。

這兩種替代方式預設為關閉，可在 **全域 Feed 設定** 中找到。它們由第三方營運，對方能看到 Nora 向其要求了哪些個人檔案。

## 管理和備份來源

**管理來源** 會列出你追蹤的所有內容。你可以搜尋、依網路篩選、排序或移除來源。移除來源時，它的貼文也會從 Feed 中移除。

若要將來源移到其他地方：

- **OPML：** 在 **管理來源** 中選擇 **⋮ → 匯出來源…**。時間軸會變成資料夾。
- **設定備份：** 從 **設定 → 備份** 匯出時，會包含來源和時間軸。
- **同步：** 開啟 Nora 的選用同步功能後，來源和時間軸會在裝置之間同步。通知設定只會保留在各自的裝置上。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">管理來源</h2>
    <p class="screenshot-card__body">
      每一列顯示最新貼文和上次成功檢查的時間。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/manage-sources.webp" width="1080" height="2220" alt="「管理來源」畫面，列出八個來源，並提供搜尋、排序和網路篩選功能" />
    </div>
  </figure>
</div>

## 儲存空間和其他設定

以下選項位於 **全域 Feed 設定** 中：

- **每個來源保留的貼文數：** 預設為 100，最多 1,000。較舊的貼文會被移除。
- **媒體儲存空間：** 預設最多 1 GB。最舊貼文的媒體會最先移除，你也可以選擇 **清除媒體** 來全部移除。
- **僅透過 Wi-Fi 下載媒體：** 預設為開啟。使用行動數據時，相片和影片會在你查看時載入，而不會預先載入。
- **包含 Instagram Reels：** 關閉後會保留相片和輪播貼文，但隱藏 Reels。
- **在新分頁中顯示 Feed：** 關閉後會隱藏這個捷徑。

## 關閉 Feed

在 **設定 → 偏好設定** 中關閉 **Feed**。Nora 會停止檢查你的來源，並關閉所有開啟中的 Feed 分頁。你的來源會保留，重新開啟後即可繼續使用。
