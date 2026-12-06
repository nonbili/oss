---
title: "NouTube 0.7.12 Makes Android Playback Controls Reorderable"
description: Put playback controls where you want them on Android, keep cover art in Opus downloads, and choose from 26 app languages.
date: 2026-12-06
product: noutube
---

In NouTube 0.7.12, you can put **Playback speed** and **Video quality** at the front of the Android toolbar so they’re within reach while you watch. The update also adds cover art to Opus downloads on Android and brings NouTube to 26 languages.

## Put Playback Controls Within Reach

On Android, open **Settings → Appearance → Toolbar buttons**. Drag **Playback speed** and **Video quality** to the top of the list to put them first on the toolbar while you watch a video. **Sleep timer**, **Queue**, and **Pinned scripts** can be reordered from the same list.

Swipe sideways on the toolbar to reach more buttons. A faded edge shows when there’s more to scroll to. By default, playback controls sit at the end so your navigation buttons stay in place as playback controls appear and disappear.

![Android Appearance settings with Playback speed and Video quality enabled in the first two rows under Toolbar buttons, with drag handles on the right](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "Drag Playback speed and Video quality to the top of Toolbar buttons.")
![NouTube watch page playing Big Buck Bunny in portrait, with 1x speed and Auto quality first on the toolbar and a trailing fade over the scrollable buttons](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "Speed and quality appear first on the watch page toolbar, with a faded edge showing more buttons to scroll to.")

## Keep Cover Art in Opus Downloads

When you download audio in Opus format on Android, NouTube embeds track metadata and the video thumbnail in the `.opus` file. A compatible audio player can show the title and cover art when you open the file.

![VLC audio player showing the locally downloaded Big Buck Bunny Opus file with its embedded thumbnail artwork, track title, and Blender artist tag](/blog/noutube-0-7-12/android-opus-cover-art.webp "Opening the downloaded .opus file in VLC shows its embedded cover art and track metadata.")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Filter Community Posts by Channel

If you already block a channel, NouTube now hides its community posts and polls from your YouTube feed as well as its videos. Your existing channel entries apply automatically. To add another channel, open **Settings → Blocklist → Channels** and enter the channel name, handle, or URL.

## Choose From 26 Languages

NouTube now supports Arabic, Dutch, Estonian, Greek, Hungarian, Korean, Latvian, Swedish, and Thai. Choose your app language in **Settings → Appearance → Language**. This update also fills in missing translations for existing languages.

You can help improve the translations on [Weblate](https://hosted.weblate.org/projects/noutube).

## Other Fixes

- **Hide Ask Gemini button** now leaves YouTube’s Like and Dislike buttons visible.
- On Android, YouTube’s player handles the swipe to fullscreen directly, reducing gesture conflicts.
- Text is visible again when you type in the cookie and sleep timer dialogs.
- **Save to Photos** no longer crashes on iOS, and the NouTube toolbar stays clear of the window controls on iPad.

[Install or update NouTube](/noutube/install/) or [see v0.7.12 on GitHub](https://github.com/nonbili/NouTube/releases/tag/v0.7.12).
