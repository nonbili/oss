---
title: Custom Styles and Scripts
description: Add your own CSS and JavaScript to YouTube and YouTube Music in NouTube.
sidebar:
  order: 8
---
NouTube has switches for hiding Shorts, comments, and other parts of YouTube. See [Playback and Distraction-Free Viewing](/noutube/playback/) for those. For anything else, you can add your own CSS and JavaScript in **Settings → User Styles & Scripts**.

## Add A Style

1. Tap **Add style** and enter a name.
2. Write your CSS, or tap the folder button to load a file.
3. Tap **Save**.

For example, this makes video thumbnails gray:

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

Styles apply to both YouTube and YouTube Music. YouTube uses different pages on phones and computers, so a style written for one may not work on the other.

## Add A Script

1. Tap **Add script** and enter a name.
2. Write your JavaScript, or tap the folder button to load a file.
3. Tap **Run** to try it on the current page, then tap **Save**.

For example, this scrolls back to the top of the page:

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

There are two options for each script:

- **Pin to toolbar:** Add a button to the toolbar, so you can run the script when you need it. If you pin several scripts, the button opens a list.
- **Run at document start:** Run the script before the page is built. Use this for scripts that need to change something before YouTube loads. It isn't available on desktop yet.

Scripts that are turned on also run each time a page loads, including pinned ones. Moving from one video to another usually doesn't load a new page, so the script won't run again.

![NouTube's custom style editor with a style named Gray thumbnails](/screenshots/noutube/customization/style-editor.webp "A style only needs a name and some CSS.")
![NouTube's custom script editor with a script named Back to top that is pinned to the toolbar](/screenshots/noutube/customization/script-editor.webp "Try a script with Run before you save it.")

## Import A Userscript

When you load a userscript file, NouTube reads its name and when it should run. It ignores the `@match` rules, so the script runs on both YouTube and YouTube Music. It doesn't provide the `GM_` functions some userscripts need, so those scripts may not work.

A script can read and change everything on YouTube, including your account if you're signed in. Only add scripts you trust.

## Back Up Your Styles And Scripts

**Export settings** in **Settings → Import & export** saves your styles and scripts together with your settings. See [Sync and Backup](/noutube/sync-and-backup/).

## When Something Stops Working

YouTube changes often, and a style or script can break when it does. Use the switches in **User Styles & Scripts** to turn them off one at a time and find the cause. Short rules are the easiest to fix.
