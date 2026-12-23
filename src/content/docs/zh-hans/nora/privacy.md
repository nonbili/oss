---
title: 隐私与拦截
description: Nora 的广告和追踪器拦截、链接清理、WebRTC 泄漏防护以及代理设置。
sidebar:
  order: 3.7
---
Nora 默认会拦截广告和追踪器、清理链接，并防止 WebRTC IP 泄漏。你也可以选择使用代理。

## 拦截广告和追踪器

**设置 → 偏好设置** 中的 **启用网络屏蔽列表** 会拦截发往已知广告和跟踪服务器的请求。它使用 EasyList、EasyPrivacy 和 Brave 的列表，默认开启。点按 **更新屏蔽列表** 可获取最新规则。

如果某个页面无法正常使用，请在它的 **⋮** 菜单中关闭 **屏蔽此网站上的广告**。在桌面端，该选项位于标签页的菜单中。其他网站的拦截仍会保持开启。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">偏好设置</h2>
    <p class="screenshot-card__body">
      屏蔽列表、WebRTC 和代理设置位于页面末尾。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="Nora 的“偏好设置”，其中“启用网络屏蔽列表”和“防止 WebRTC IP 泄漏”已开启，“启用代理”已关闭" />
    </div>
  </figure>
</div>

## 移除链接中的跟踪参数

当你打开、分享或复制链接时，Nora 会移除 `fbclid`、`igsh` 和 `utm_source` 等跟踪参数。你无需开启任何设置。

## 防止 WebRTC 泄漏

WebRTC 是浏览器通话背后的技术。即使你使用代理或 VPN，网站也可以借助它找到你的真实 IP 地址。**防止 WebRTC IP 泄漏** 可以阻止这种情况，默认开启。

大多数通话仍可正常使用。如果某个通话无法连接，请在 **设置 → 偏好设置** 中关闭此设置，然后重新加载页面。

## 使用代理

在 Android 和 iOS 上，在 **设置 → 偏好设置** 中开启 **启用代理**，然后输入 HTTP 或 SOCKS 代理的信息。它适用于你打开的网站和“动态”。桌面应用没有此设置。

- 用户名和密码只保存在你的设备上，不会包含在备份或同步中。
- 在 Android 上，设置了用户名和密码期间，设备上的其他应用可以使用该代理连接。
- iOS 16 仅支持 HTTP 代理，而且只适用于“动态”。其他情况都需要 iOS 17 或更高版本。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">代理</h2>
    <p class="screenshot-card__body">
      输入主机和端口。用户名和密码为选填。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="Nora 的代理设置，包含 HTTP 和 SOCKS 类型，以及主机、端口、用户名和密码输入框" />
    </div>
  </figure>
</div>

## 清除网站数据

如需退出登录某个网站并移除其数据，请打开该网站，然后选择 **⋮ → 工具 → 网站数据 → 清除网站数据**。这只影响当前配置文件。如需清除整个配置文件的数据，请参阅[配置文件和账号](/zh-hans/nora/profiles/)。
