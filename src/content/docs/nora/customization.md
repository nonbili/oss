---
title: Custom Styles and Scripts
description: Hide parts of social sites, and add your own CSS and JavaScript in Nora.
sidebar:
  order: 8
---
Nora has switches for hiding common distractions. You can also add your own CSS and JavaScript to any site.

## Use The Built-In Options

Open **Settings → Services**. The options for a site appear below its name:

- **Facebook:** Hide the feed.
- **Reddit:** Hide game posts, or open old Reddit on Android and iOS.
- **X:** Hide the home timeline tabs, Grok, recommendations, or engagement counts. You can also start on **Following** and show the latest search results first.

Only **Hide X bottom nav bar on scroll** is on when you install Nora. You can also turn off a site here to remove it from the new tab page.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Services</h2>
    <p class="screenshot-card__body">
      Options for each site. X has the most.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/services.webp" width="1080" height="2220" alt="Nora's Services settings showing the switches for X, including Hide X Grok UI and Hide X engagement counts" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">User Styles & Scripts</h2>
    <p class="screenshot-card__body">
      Turn your own styles and scripts on or off.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/styles.webp" width="1080" height="2220" alt="Nora's User Styles & Scripts page with example custom styles and scripts, each with a switch" />
    </div>
  </figure>
</div>

## Add A Style

1. Open **Settings → User Styles & Scripts** and tap **Add style**.
2. Enter a name and the sites it's for in **Host globs**.
3. Write your CSS, or choose **Import CSS** to load a file.
4. Tap **Preview** to try it on the current tab, then save.

For example, this hides the images in posts on X:

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Edit custom style</h2>
    <p class="screenshot-card__body">
      Choose the sites, skip some pages, and preview the result.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/style-editor.webp" width="1080" height="2220" alt="Nora's custom style editor with fields for name, host globs, exclude paths, and CSS" />
    </div>
  </figure>
</div>

## Choose Where It Applies

Separate several entries with commas.

| **Host globs** | Matches |
| --- | --- |
| `reddit.com` | `reddit.com`. Styles also match `www.reddit.com`, but scripts don't. |
| `*.reddit.com` | Every subdomain, such as `www.reddit.com` and `old.reddit.com` |

To skip some pages on those sites, use **Exclude paths**. Nora compares each entry with the whole path and query of the address, and `*` matches anything:

| **Exclude paths** | Skips |
| --- | --- |
| `/groups/*` | Every page under `/groups/` |
| `*search_results*` | Any page with `search_results` in its path or query |

## Add A Script

Tap **Add script** on the same page. A script runs once each time a matching page loads. Tap **Run** to try it on the current tab.

**Pin to toolbar** adds a button for the script to the toolbar on matching sites, so you can run it when you need it.

You can also import a userscript file. Nora reads its name, its `@match` and `@include` sites, and its exclusions. It uses only the site part of `@match`, not the path. It doesn't provide the `GM_` functions some userscripts need, so those scripts may not work.

If a script keeps running while you move around a site, it can call `noraUserScript.isExcluded()` to check whether to pause on the current page.

A script can read and change everything on the sites it matches, including your account there. Only add scripts you trust.

## When Something Stops Working

Sites change often, and a style or script can break when they do. Turn off your styles and scripts one at a time to find the cause. Short rules for one site are the easiest to fix.
