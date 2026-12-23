---
title: 动态
description: 使用 Nora 内置的订阅阅读器，在一条按时间排序的时间线中关注多个社交网络的账号。
sidebar:
  order: 3.5
---
“动态”从八个社交网络收集你所选账号的新帖子，并按从新到旧的顺序显示。其中许多账号无需登录即可关注。

“动态”支持 Android、iOS 和桌面端。可以从新标签页或 Nora 的 **⋮** 菜单打开。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">动态</h2>
    <p class="screenshot-card__body">
      汇集所有来源的帖子。圆点表示你还没看过的帖子。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/timeline.webp" width="1080" height="2220" alt="Nora 的“动态”在一条时间线中显示来自 Bluesky 和 Mastodon 账号的帖子" />
    </div>
  </figure>
</div>

## 可以关注的内容

在 Nora 中，你关注的每个账号或社区都称为 **来源**。

| 网络 | 来源 |
| --- | --- |
| Bluesky、Instagram、Threads、TikTok、X | 个人主页 |
| Mastodon | 任意服务器上的个人主页 |
| Reddit | Subreddit 和用户主页 |
| Facebook | 公共主页、个人主页和小组 |

大多数 Facebook 个人主页以及所有小组只向已登录的账号显示帖子。请参阅[使用你的登录状态](#使用你的登录状态)。

## 添加来源

**从页面添加：** 在标签页中打开个人主页或社区，然后从 **⋮** 菜单中选择 **关注 @…**。在桌面端，**关注 @…** 位于标签页的菜单中。再次选择即可取消关注。

**通过链接添加：** 在“动态”中点按顶部的时间线名称，然后选择 **添加来源**。每行粘贴一个主页链接，Nora 会在添加前显示识别出了哪些链接。

**从文件添加：** 从同一菜单打开 **管理来源**，然后选择 **⋮ → 导入来源…**。你可以导入 OPML 文件，或每行包含一个主页链接的 `.txt` 文件。OPML 文件夹会成为时间线。只会导入上述网络的链接，其他 RSS 订阅源会被跳过。

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">关注</h2>
    <p class="screenshot-card__body">
      关注当前标签页中打开的个人主页。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/watch-menu.webp" width="1080" height="2220" alt="Bluesky 个人主页上的 Nora 三点菜单，其中“关注 @bsky.app”处于关闭状态" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">添加来源</h2>
    <p class="screenshot-card__body">
      一次粘贴多个主页链接。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/add-sources.webp" width="1080" height="2220" alt="“添加来源”对话框，粘贴的三个链接被识别为 Bluesky、Mastodon 和 Reddit 来源" />
    </div>
  </figure>
</div>

## 用时间线整理来源

用时间线把朋友、新闻和爱好分开。点按“动态”顶部的时间线名称即可切换，也可以选择 **新建时间线** 来创建一条。

一个来源同一时间只属于一条时间线。将它添加到另一条时间线，就会移到那里。**所有来源** 始终显示全部内容。

在 **时间线设置** 中，你可以更改时间线的名称、表情符号、来源、通知和检查频率。删除时间线后，其中的来源仍会保留在 **所有来源** 中。

如需从新标签页直接打开某条时间线，请先切换到该时间线，然后从时间线菜单中选择 **固定到新标签页**。

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">时间线菜单</h2>
    <p class="screenshot-card__body">
      切换时间线、添加来源或打开设置。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/timeline-menu.webp" width="1080" height="2220" alt="“动态”的时间线菜单，列出“所有来源”、Design、Tech 和 Visuals，下方是来源和设置操作" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">时间线设置</h2>
    <p class="screenshot-card__body">
      勾选要放入该时间线的来源。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/timeline-settings.webp" width="1080" height="2220" alt="Design 时间线的“时间线设置”，通知已开启，检查间隔为 30 分钟，勾选了三个来源" />
    </div>
  </figure>
</div>

## 阅读帖子和浏览媒体

- **打开原帖：** 点按帖子即可在原网站中打开，你可以在那里阅读回复或进行互动。
- **只看一个来源：** 点按作者的名称或头像，或从顶部的一排来源中选择。
- **只看媒体：** 点按网格按钮，只显示带有照片或视频的帖子。每条时间线都会记住这一选择。
- **保存媒体：** 全屏打开照片或视频进行保存，或从帖子的 **⋮** 菜单中选择 **保存媒体**。
- **缩放：** 在移动端双指张合，在桌面端按住 `Ctrl`/`Cmd` 并滚动。

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">照片和视频</h2>
    <p class="screenshot-card__body">
      网格只显示带有媒体的帖子。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/media-grid.webp" width="1080" height="2220" alt="“动态”以三列网格显示照片和视频帖子" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">单个来源</h2>
    <p class="screenshot-card__body">
      点按账号名旁边的箭头，查看上次检查的时间。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/source-details.webp" width="1080" height="2220" alt="只显示一个 Bluesky 来源的“动态”，其中列出上次检查、最新帖子、检查间隔、账号和通知状态" />
    </div>
  </figure>
</div>

## 选择检查和通知的时机

Nora 默认每小时检查一次各个来源。你可以通过 **检查间隔** 选择从每 15 分钟到每天一次的频率。

通知默认关闭。可以通过 **有新帖子时通知我** 开启。

这两项都可以在三个层级设置，以范围最具体的设置为准：

1. **单个来源：** 在“动态”中选择该来源，然后打开它的 **⋮** 菜单。
2. **单条时间线：** 打开 **时间线设置**。
3. **全部：** 打开 **全局动态设置**。

在 Android 和 iOS 上，后台检查的时间由系统决定，因此帖子和通知可能会延迟到达。TikTok 来源仅在 Nora 打开时检查。在桌面端，只要 Nora 在运行就会检查，即使窗口已最小化。

## 使用你的登录状态

**全局动态设置** 中的 **使用我的登录状态** 默认开启。如果你在某个 [Nora 配置文件](/zh-hans/nora/features/#账号隔离)中登录了 X、Instagram、Reddit 或 Facebook，“动态”会使用该账号检查同一网络上的来源。这样更新会更可靠，但网站能看到你关注了哪些账号。

如果你有多个配置文件，可以为每个网络选择要使用的配置文件。关闭 **使用我的登录状态** 后，所有检查都不会使用账号。匿名配置文件始终不会被使用。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">全局动态设置</h2>
    <p class="screenshot-card__body">
      所有来源的默认设置，以及每个网络使用的账号。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/feed-settings.webp" width="1080" height="2220" alt="“全局动态设置”，包含检查间隔、每个来源保留的帖子数、“使用我的登录状态”，以及每个网络的账号选择" />
    </div>
  </figure>
</div>

## 如果某个来源停止更新

在“动态”中选择该来源，点按账号名旁边的箭头，查看上次检查的时间和错误信息。

- **网站要求登录：** 在任意 Nora 配置文件中登录该网站，并保持 **使用我的登录状态** 开启。
- **网站要求降低访问频率：** Nora 会在一小时后重试。延长 **检查间隔** 可以减少这种情况。
- **Instagram 仍然失败：** 将 **从 imginn 读取 Instagram** 设为 **Instagram 失败时** 或 **优先，其次 Instagram**。此方式仅在 Nora 打开时有效，而且 imginn 可能会要求你确认自己不是机器人。
- **X 仍然失败：** 将 **从 Nitter 读取 X** 设为 **X 失败时** 或 **优先，其次 X**，然后添加至少一个 Nitter 实例。

这两种替代方式默认关闭，可在 **全局动态设置** 中找到。它们由第三方运营，对方能看到 Nora 向其请求了哪些个人主页。

## 管理和备份来源

**管理来源** 会列出你关注的所有内容。你可以搜索、按网络筛选、排序或移除来源。移除来源时，它的帖子也会从“动态”中移除。

如需将来源转移到其他地方：

- **OPML：** 在 **管理来源** 中选择 **⋮ → 导出来源…**。时间线会成为文件夹。
- **设置备份：** 从 **设置 → 备份** 导出时，会包含来源和时间线。
- **同步：** 开启 Nora 的可选同步功能后，来源和时间线会在设备之间同步。通知设置只保留在各自的设备上。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">管理来源</h2>
    <p class="screenshot-card__body">
      每一行显示最新帖子和上次成功检查的时间。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/manage-sources.webp" width="1080" height="2220" alt="“管理来源”界面，列出八个来源，并提供搜索、排序和网络筛选功能" />
    </div>
  </figure>
</div>

## 存储空间和其他设置

以下选项位于 **全局动态设置** 中：

- **每个来源保留的帖子数：** 默认为 100，最多 1,000。较旧的帖子会被移除。
- **媒体存储空间：** 默认最多 1 GB。最旧帖子的媒体会最先被移除，你也可以选择 **清除媒体** 来全部移除。
- **仅通过 Wi-Fi 下载媒体：** 默认开启。使用移动数据时，照片和视频会在你查看时加载，而不会提前加载。
- **包含 Instagram Reels：** 关闭后会保留照片和轮播帖子，但隐藏 Reels。
- **在新标签页上显示动态：** 关闭后会隐藏该快捷方式。

## 关闭“动态”

在 **设置 → 偏好设置** 中关闭 **动态**。Nora 会停止检查你的来源，并关闭所有已打开的“动态”标签页。你的来源会保留，重新开启后即可继续使用。
