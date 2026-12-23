---
title: Privacy and Blocking
description: Ad and tracker blocking, link cleanup, WebRTC leak protection, and proxy settings in Nora.
sidebar:
  order: 3.7
---
Nora blocks ads and trackers, cleans links, and prevents WebRTC IP leaks by default. Using a proxy is optional.

## Block Ads And Trackers

**Enable network blocklist** in **Settings → Preferences** blocks requests to known ad and tracking servers. It uses EasyList, EasyPrivacy, and Brave's lists, and it's on by default. Tap **Update blocklist** to get the latest rules.

If a page doesn't work, turn off **Block ads on this site** in its **⋮** menu. On desktop, it's in the tab's menu. Blocking stays on for other sites.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Preferences</h2>
    <p class="screenshot-card__body">
      The blocklist, WebRTC, and proxy settings are at the end of the page.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="Nora's Preferences with Enable network blocklist and Prevent WebRTC IP leaks switched on and Enable proxy switched off" />
    </div>
  </figure>
</div>

## Remove Tracking From Links

Nora removes tracking parameters such as `fbclid`, `igsh`, and `utm_source` when you open, share, or copy a link. You don't need to turn anything on.

## Prevent WebRTC Leaks

Sites can use WebRTC, the technology behind calls in the browser, to find your real IP address even when you use a proxy or VPN. **Prevent WebRTC IP leaks** stops this and is on by default.

Most calls still work. If one doesn't connect, turn the setting off in **Settings → Preferences** and reload the page.

## Use A Proxy

On Android and iOS, turn on **Enable proxy** in **Settings → Preferences** and enter the details of an HTTP or SOCKS proxy. It applies to the sites you open and to Feed. The desktop app doesn't have this setting.

- The username and password stay on your device. They aren't included in backups or sync.
- On Android, other apps on your device can use the proxy connection while a username and password are set.
- iOS 16 supports only an HTTP proxy, and only for Feed. Everything else needs iOS 17 or later.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Proxy</h2>
    <p class="screenshot-card__body">
      Enter a host and port. A username and password are optional.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="Nora's proxy settings with HTTP and SOCKS types and fields for host, port, username, and password" />
    </div>
  </figure>
</div>

## Clear Site Data

To sign out of one site and remove its data, open it and choose **⋮ → Tools → Site Data → Clear site data**. This affects only the current profile. To clear a whole profile, see [Profiles and Accounts](/nora/profiles/).
