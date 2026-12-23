---
title: 配置文件和账号
description: 使用 Nora 配置文件在同一网站上使用多个账号，为每个网站使用独立会话，以及无需登录即可浏览。
sidebar:
  order: 3.6
---
每个配置文件都有自己的 Cookie 和网站数据。在一个配置文件中登录一个账号，在另一个配置文件中登录另一个账号，两者都会保持登录状态。你也可以让某个配置文件保持未登录状态。

## 添加配置文件

打开 **设置 → 配置文件和会话**，点按 **+**。为配置文件设置名称和颜色，以便区分它的标签页。

每个配置文件旁边的 **⋮** 菜单提供以下操作：

- **编辑：** 更改名称或颜色。
- **导出配置文件 Cookie：** 将该配置文件的 Cookie 保存为文件。文件中可能包含登录会话，请妥善保管，不要外传。
- **清除数据：** 退出登录该配置文件中的所有网站，并关闭它的标签页。
- **删除：** 移除该配置文件及其数据和标签页。Default 配置文件无法删除。

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">配置文件和会话</h2>
    <p class="screenshot-card__body">
      你的配置文件，下方是会话设置。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="Nora 的“配置文件和会话”设置，显示四个配置文件、“每个网站一个配置文件”和“隐藏登录提示”" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">选择配置文件</h2>
    <p class="screenshot-card__body">
      在新标签页顶部选择配置文件，然后打开网站。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="Nora 的新标签页，网站列表上方显示“自动”、Default、Work 和 Personal 配置文件" />
    </div>
  </figure>
</div>

## 为标签页选择配置文件

- **新标签页：** 打开网站之前，在页面顶部选择配置文件。
- **已打开的标签页：** 从 **⋮** 菜单中选择 **在配置文件中重新打开**。在桌面端，该选项位于标签页的菜单中。
- **页面上的链接：** 长按链接，然后选择 **在配置文件中打开**。

从标签页打开的链接会继续使用该标签页的配置文件。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">在配置文件中重新打开</h2>
    <p class="screenshot-card__body">
      将当前页面切换到另一个账号。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="Nora 的“在配置文件中重新打开标签页”窗口，为一个 Bluesky 页面选中了 Default" />
    </div>
  </figure>
</div>

## 自动隔离每个网站

在 **设置 → 配置文件和会话** 中开启 **每个网站一个配置文件**，即可让每个网站使用独立的会话，无需自己创建配置文件。此设置默认关闭。

开启后，新标签页会使用 **自动**。从某个网站打开的链接会留在该网站的会话中，即使它指向另一个网站。你仍然可以为任何标签页选择自己的配置文件。

点按 **管理自动配置文件** 可查看这些会话，并删除不再需要的会话。删除某个会话会让你退出登录对应的网站。

## 无需登录即可浏览

在 **设置 → 配置文件和会话** 中开启 **隐藏登录提示**。Nora 会添加一个 Anonymous 配置文件，隐藏 Facebook、Instagram、Threads、Tumblr 和 X 上的登录与“在应用中打开”提示。你的其他配置文件不受影响。

在此配置文件中，Instagram 会以桌面版网站打开，因此你可以持续滚动浏览公开账号的帖子并播放它们。如果某个网站这样使用时效果不佳，请在它的 **⋮** 菜单中关闭 **隐藏此网站上的登录提示**。

如需查找公开帖子，请打开 **⋮ → 工具 → 搜索**，然后使用 **搜索公开帖子**。它通过 DuckDuckGo 每次搜索一个网络。

此模式只隐藏提示。它不会隐藏你的 IP 地址，也不能让你查看私密账号。

## 使用 Cookie 登录

有些网站不允许在应用内登录。遇到这种情况时，可以从桌面浏览器复制你的会话：

1. 在电脑上登录该网站。然后从浏览器的开发者工具中复制页面请求的 `Cookie` 标头，或使用浏览器扩展导出 `cookies.txt` 文件。
2. 在 Nora 的标签页中打开同一个网站。
3. 打开 **⋮ → 工具 → 网站数据**，点按 **注入 Cookie**。
4. 选择一个配置文件，然后粘贴标头或导入文件。

任何拿到这些 Cookie 的人都可以使用你的账号。不要分享它们，用完后请删除副本。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">网站数据</h2>
    <p class="screenshot-card__body">
      导出、注入或清除当前打开网站的 Cookie。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="Nora 的“网站数据”工具，包含“导出 cookies.txt”、“注入 Cookie”和“清除网站数据”按钮" />
    </div>
  </figure>
</div>
