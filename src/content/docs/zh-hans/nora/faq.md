---
title: 常见问题 (FAQ)
description: 关于 Nora 的常见问题解答。
sidebar:
  order: 9
---
## Nora 能打开其他应用中的 Instagram 或 Facebook 链接吗？

可以，仅限 Android。如果链接没有在 Nora 中打开：

- 在 Android 的应用设置中打开 Nora 的页面，选择 `Open by default`，然后允许支持的链接。
- 如果链接仍由官方应用打开，请关闭官方应用的支持链接，或者停用或卸载它。

请参阅[支持的网址](/zh-hans/nora/supported-services/)。

## 为什么我无法登录某个网站？

有些网站会阻止在应用内登录，使用 Google 账号时尤其如此。请先尝试使用用户名和密码。如果不行，请从桌面浏览器复制 Cookie，然后[使用 Cookie 登录](/zh-hans/nora/profiles/)。

## 如何在同一个网站上使用两个账号？

为每个账号创建一个配置文件。请参阅[配置文件和账号](/zh-hans/nora/profiles/)。

## 页面显示异常或无法加载，该怎么办？

1. 重新加载页面。
2. 在 **⋮** 菜单中关闭 **屏蔽此网站上的广告**。
3. 关闭你的[自定义样式和脚本](/zh-hans/nora/customization/)。
4. 在 **⋮** 菜单中切换到桌面版网站。
5. 通过 **⋮ → 工具 → 网站数据 → 清除网站数据** 清除该网站的数据。这会让你退出登录该网站。

有些用户尝试这些步骤后，仍会在 Instagram 上看到错误页面。请关注 [issue #147](https://github.com/nonbili/Nora/issues/147) 了解最新进展。

## 如何下载图片或视频？

长按图片即可看到下载选项。Nora 可以下载 Facebook、Instagram、TikTok 和 X 的视频。在 Android 和桌面端，你还可以在 **⋮ → 工具** 中粘贴链接。

## 可以使用 uBlock Origin 或 Dark Reader 等浏览器扩展吗？

不可以，但 Nora 自带[广告拦截](/zh-hans/nora/privacy/)，并支持[自定义样式和脚本](/zh-hans/nora/customization/)。如果你想在自己的浏览器中搭配扩展打开社交网站，可以试试我们的书签启动器 [Nori](/zh-hans/nori/)。

## 可以限制我使用社交网络的时间吗？

可以。打开 **设置 → 使用限制**，设置 PIN 码，然后为特定网络或整个应用添加每日限额。时间用完后，Nora 会将其锁定到午夜，除非你输入 PIN 码。

## 我应该在哪里报告 Bug 或请求功能？

请使用 [GitHub Issues](https://github.com/nonbili/Nora/issues)。
