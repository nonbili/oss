---
title: Playback and Distraction-Free Viewing
description: Play videos in the background, queue what comes next, set the speed and quality, use the sleep timer, and hide Shorts, comments, or channels in NouTube.
sidebar:
  order: 3.3
---
NouTube adds playback controls to YouTube and lets you hide the parts you don't want to see. **Settings** has two **Preferences** entries. The ones on this page are under **YouTube**, at the top.

## Play In The Background

Start a video or song, then switch to another app or turn off the screen. It keeps playing, and there's nothing to turn on.

Control it from the notification or the lock screen. To choose the buttons, open **Settings → Appearance**:

- **Android:** Under **Media notification buttons**, turn on the ones you want. Android shows up to four next to the play button.
- **iOS:** Under **Lock screen buttons**, turn on **Rewind** and **Forward** to skip within a video. Turn them off to get **Previous** and **Next** instead.

![A NouTube video in Android's media controls with previous, next, rewind, and forward buttons](/screenshots/noutube/playback/media-notification.webp "Playback continues while you use other apps.")
![NouTube's media notification button settings with Previous, Next, Rewind, and Forward turned on](/screenshots/noutube/playback/media-buttons.webp "Choose the buttons for the media notification.")

## Set A Speed And Quality

NouTube remembers the speed and quality you choose and uses them for the next videos. If a video doesn't have that quality, YouTube picks one.

You can change both in YouTube's own player menu. To keep them in the toolbar, turn on these buttons:

- **Android:** In **Settings → Appearance → Toolbar buttons**, turn on **Playback speed** and **Video quality**.
- **iOS and desktop:** In the same place, turn on **Show playback speed control** and **Show video quality control**.

Speeds go from 0.25x to 4x.

![NouTube's toolbar button settings with Playback speed, Video quality, and Sleep timer turned on](/screenshots/noutube/playback/toolbar-buttons.webp "On Android, drag the handles to change the order.")
![NouTube's Playback speed dialog with speeds from 0.25x to 4x](/screenshots/noutube/playback/speed.webp "Tap the speed in the toolbar to change it.")

## Keep Watching In A Small Window

On Android, there are two options in **Preferences**. Both are off by default.

- **Mini player:** Go back from a video, and it keeps playing in a corner while you browse YouTube. Drag it anywhere, tap it to return to the video, or close it.
- **Picture-in-picture:** Leave NouTube while a video is playing, and it continues in a floating window over other apps. This needs Android 8 or later and doesn't work in YouTube Music.

On iOS, tap the picture-in-picture button in the toolbar before you leave the app. On desktop, choose **⋮ → Picture-in-Picture**.

![A video playing in NouTube's mini player over the Blender channel page](/screenshots/noutube/playback/mini-player.webp "The mini player stays in a corner while you browse.")
![A NouTube video playing in a floating window on the Android home screen](/screenshots/noutube/playback/picture-in-picture.webp "Picture-in-picture works over your other apps.")

## Set A Sleep Timer

The sleep timer is available on Android. Open **Settings → Tools → Sleep timer**, then choose 15, 30, 45, or 60 minutes, or enter your own time up to 24 hours. NouTube pauses playback when the time is up.

While the timer is running, a moon button appears in the toolbar. Tap it to see the time left, cancel the timer, or replace it. To keep the button there all the time, turn on **Sleep timer** in **Toolbar buttons**.

![NouTube's Sleep timer dialog with buttons for 15, 30, 45, and 60 minutes and a field for custom minutes](/screenshots/noutube/playback/sleep-timer.webp "Pick a time or enter your own.")

## Skip Ads And Sponsored Segments

- **Block ads:** On by default. You can turn it off to support creators.
- **Sponsor block:** On by default. It skips sponsored parts, intros, and other segments marked by the SponsorBlock community. To find them, NouTube sends the video's ID to `sponsor.ajay.app`.

## Queue Or Repeat Videos

To line up videos on YouTube, open a video's **⋮** menu and tap **Add to queue**. A queue button then appears in the toolbar. Tap it to change the order, remove a video, or clear the list. YouTube Music has its own queue.

The queue stays there after you close NouTube, until you clear it. On Android and iOS, turn on **Open queue on launch** in the **NouTube** preferences to continue it when you open the app.

To repeat one video, first add the loop button to the toolbar in **Settings → Appearance**. It's called **Loop** on Android and **Show Loop button in toolbar** on iOS and desktop. Then tap it on the video page.

![NouTube's queue with three videos and arrows to change their order](/screenshots/noutube/playback/queue.webp "Use the arrows to change what plays next.")

## Stop The Next Video

Turn on **Disable autoplay** to stop YouTube from playing a recommended video when yours ends. Your queue and playlists still continue.

On Android and iOS, **Back skips watched videos** makes the back button return to the page you came from instead of going through every video you watched. It's in the **NouTube** preferences.

## Hide What Distracts You

Use the switches under **Distraction-free**:

| Switch | What it hides |
| --- | --- |
| **Hide shorts in timeline** | Shorts in your feed and other lists. On by default. |
| **Hide Shorts in navbar** | The Shorts tab |
| **Hide home feed** | Videos on the YouTube home page |
| **Hide related videos** | Suggestions next to or below a video |
| **Hide end screens** | Suggestions shown over the end of a video or while it's paused |
| **Hide mix playlist** | Mixes that YouTube creates for you |
| **Hide community posts** | Channels' text and image posts |
| **Hide Ask Gemini button** | The button that opens Gemini below a video |
| **Hide comments** | Comments below a video |

To see a plain frame from the video instead of the creator's image, choose a frame in **Avoid clickbait thumbnails**.

## Block Channels And Keywords

Open **Settings → Blocklist**:

- **Channels:** Enter a channel's name, handle, or address. It has to match exactly. This hides the channel's videos and community posts.
- **Keywords:** Enter a word or phrase. NouTube hides every video with it in the title, even inside a longer word.

Use the switch next to an entry to turn it off without deleting it.

![NouTube's Distraction-free settings with switches for Shorts, the home feed, related videos, end screens, and comments](/screenshots/noutube/playback/distraction-free.webp "Hide only the parts you don't want.")
![NouTube's Blocklist with one blocked channel and the keywords reaction and spoiler](/screenshots/noutube/playback/blocklist.webp "Block a channel, or any title with a certain word.")

To hide something that isn't listed here, add your own [style or script](/noutube/customization/).
