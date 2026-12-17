---
title: "Nora 0.9.9 Brings Tabs Within Thumb’s Reach on Android"
description: "Switch tabs from the bottom of your screen, skip specific pages in custom styles and scripts, and search Xueqiu from a new tab."
date: 2026-12-17
product: nora
---

Tap the tab count on an Android phone and your tabs slide up from the bottom of the screen. Nora opens the list at your current tab, with **+** and **Close All** always visible as you scroll. Tap a tab to switch, or swipe down from the top of the list to dismiss it.

![Nora’s Android tab switcher showing Wikipedia, GitHub, and the selected Nonbili OSS tab in a sheet at the bottom of the screen](/blog/nora-0-9-9/tab-switcher.webp "The current tab is highlighted in the list.")

Want your new tab shortcuts within reach too? Turn on **One hand mode** in **Settings → Appearance → Toolbar**. This setting used to be in the tab switcher. It now moves shortcuts toward the bottom without limiting the height of the tab list.

## Skip Specific Pages in Custom Styles and Scripts

A custom style that makes articles easier to read might also squeeze group pages and search results into a narrow column. You can now leave those pages alone.

Open the style in **Settings → User Styles & Scripts** and enter `/groups/*, *search_results*` in **Exclude paths**. Nora checks each comma-separated pattern against the page’s path and query string. The `*` matches any text.

- `/groups/*` skips every page under `/groups/`, such as `/groups/42/`.
- `*search_results*` skips any page with `search_results` anywhere in its path or query, such as `/browse?view=search_results`.

![Nora’s custom style editor with example.com in Host globs and /groups/\*, \*search_results\* in Exclude paths](/blog/nora-0-9-9/exclude-paths.webp "Separate multiple exceptions with a comma.")

Nora removes the style when you visit an excluded page and reapplies it when you leave, even if the site changes pages without reloading.

Custom scripts have the same **Exclude paths** field. Nora won’t start a script on an excluded page. If your script keeps running as you move between pages, it can call `noraUserScript.isExcluded()` to decide when to pause.

For styles, entering `example.com` in **Host globs** now covers `www.example.com` too. **Preview** also warns you if the style won’t stay active because it’s switched off, the host doesn’t match, or the page is excluded.

## Add Xueqiu to a New Tab

You can enable the shortcut and search separately. Both are off by default.

- In **Settings → Services**, turn on **Xueqiu** to add it to your new tab shortcuts.
- In **Settings → Search**, enable **Xueqiu** to search the site directly from a new tab.

## What Else Changed

- **X** — If you have ad blocking enabled, Nora now filters ads in both the new and previous versions of X’s web client.
- **Android** — On pages with many images, a long press could save the wrong one. Nora now saves the image you touched.
- **iPadOS** — The toolbar now lines up with the window controls without overlapping them.
- **Languages** — Japanese, Dutch, Thai, and Persian bring Nora to 26 languages. This release also corrects existing translations and fills in missing ones. Choose a language in **Settings → Appearance → Language** or [help translate Nora on Weblate](https://hosted.weblate.org/projects/nora).

[See the changes on GitHub](https://github.com/nonbili/Nora/compare/v0.9.8...v0.9.9).

## Get Nora

[Install or update Nora](/nora/install/), or explore the [Nora documentation](/nora/).
