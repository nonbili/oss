---
title: Downloads
description: Save YouTube videos or audio with NouTube, choose a resolution, pin your usual format, and fix downloads that fail.
sidebar:
  order: 3.7
---
NouTube can save a video, or only its sound, as a file you can play without a connection. Only download videos you have permission to save.

## Download A Video

There are a few ways to start:

- **From the video page:** Tap the download button in the toolbar.
- **From a list:** Open a video's **⋮** menu on YouTube and tap **Download**. An otter 🦦 marks the items NouTube adds.
- **From a link:** Open **⋮ → Tools** in the toolbar and paste the video's address.

On Android and desktop, tap the download icon next to a format. On iOS there are no formats to choose from. NouTube saves a single MP4 file.

NouTube downloads one video at a time from a link, not whole playlists.

![NouTube's Download video panel with Best quality, 1080p, 720p, and two audio formats](/screenshots/noutube/downloads/formats.webp "Pick a format to start the download.")
![A YouTube video menu with Download, Star, and Add to queue marked with an otter](/screenshots/noutube/downloads/video-menu.webp "Download from a list without opening the video.")

## Choose A Format

Formats are available on Android and desktop.

| Format | What you get |
| --- | --- |
| **Best quality** | The highest resolution available. Shown when the video goes above 1080p. |
| **1080p** and **720p** | Video with sound at that resolution |
| **Audio** | The best sound YouTube has, without conversion. The file type can vary. |
| **Audio (mp3)** | The sound converted to MP3, for players that need it |

**Show all formats** lists every resolution with its file type and approximate size.

If you always want the same format, tap its pin. It stays at the top for later videos. When a video doesn't have it, NouTube offers the closest lower resolution.

![NouTube's Download video panel with a finished download and 1080p pinned above the other formats](/screenshots/noutube/downloads/pinned.webp "Your pinned format comes first.")

## Find Your Files

Files go to your device's Downloads folder. To use another one on Android or desktop, tap **Browse** next to **Folder**.

**Download History** shows the progress of each download. When one is finished, tap **Open** to play it. On iOS, tap **Export** to save or share the file, and do it before you clear the download.

The list starts empty each time you open NouTube. On Android and desktop, clearing it doesn't delete your files.

## Hide The Download Button

Go to **Settings → Appearance** and turn off **Show Download button in toolbar**. You can still download from a video's **⋮** menu or from **Tools**.

## When A Download Fails

YouTube changes often, and that can break downloads. On Android and desktop, open **Settings → Tools → Update yt-dlp** first, then try again. yt-dlp is the tool NouTube uses to download.

- **YouTube wants a signed-in session:** The video is private, for members only, or age-restricted. Sign in to YouTube in NouTube and turn on **Use my cookies**. This may sign you out of YouTube, and your account could be flagged, so leave it off for other videos. It isn't available on iOS.
- **YouTube refused this download:** This video can't be downloaded for now. Most others still work.
- **That format is no longer available:** Load the formats again and pick another one.
- **Could not reach YouTube:** Check your connection. If you use a proxy in NouTube, downloads go through it too.
