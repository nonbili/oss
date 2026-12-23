---
title: Feed
description: Follow accounts from several social networks in one chronological timeline with Nora's built-in feed reader.
sidebar:
  order: 3.5
---
Feed collects new posts from the accounts you choose, across eight social networks, and shows them newest first. You can follow many of them without logging in.

Feed works on Android, iOS, and desktop. Open it from the new tab page or from Nora's **⋮** menu.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Feed</h2>
    <p class="screenshot-card__body">
      Posts from every source together. A dot marks posts you haven't seen.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/timeline.webp" width="1080" height="2220" alt="Nora's Feed showing posts from Bluesky and Mastodon accounts in one timeline" />
    </div>
  </figure>
</div>

## What You Can Follow

Nora calls each account or community you follow a **source**.

| Network | Sources |
| --- | --- |
| Bluesky, Instagram, Threads, TikTok, X | Profiles |
| Mastodon | Profiles on any server |
| Reddit | Subreddits and user profiles |
| Facebook | Pages, profiles, and groups |

Most Facebook profiles, and all groups, only show their posts to a logged-in account. See [Use Your Logins](#use-your-logins).

## Add Sources

**From a page:** Open a profile or community in a tab, then choose **Watch** from the **⋮** menu. On desktop, **Watch** is in the tab's menu. Choose it again to stop watching.

**From links:** In Feed, tap the timeline name at the top and choose **Add sources**. Paste one profile link per line, and Nora shows which ones it recognizes before you add them.

**From a file:** Open **Manage sources** from the same menu, then choose **⋮ → Import sources…**. You can import an OPML file or a `.txt` file with one profile link per line. OPML folders become timelines. Only links to the networks above are imported, so other RSS feeds are skipped.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Watch</h2>
    <p class="screenshot-card__body">
      Watch the profile that's open in the current tab.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/watch-menu.webp" width="1080" height="2220" alt="Nora's three-dot menu on a Bluesky profile, with Watch @bsky.app switched off" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Add Sources</h2>
    <p class="screenshot-card__body">
      Paste several profile links at once.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/add-sources.webp" width="1080" height="2220" alt="Add sources dialog with three pasted links recognized as Bluesky, Mastodon, and Reddit sources" />
    </div>
  </figure>
</div>

## Organize Sources Into Timelines

Use timelines to keep friends, news, and hobbies apart. Tap the timeline name at the top of Feed to switch between them, or choose **New timeline** to make one.

A source belongs to one timeline at a time. Adding it to another timeline moves it there. **All sources** always shows everything.

In **Timeline settings**, you can change a timeline's name, emoji, sources, notifications, and how often it's checked. Deleting a timeline keeps its sources in **All sources**.

To open a timeline straight from the new tab page, switch to it and choose **Pin to new tab page** from the timeline menu.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Timeline Menu</h2>
    <p class="screenshot-card__body">
      Switch timelines, add sources, or open settings.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/timeline-menu.webp" width="1080" height="2220" alt="Feed's timeline menu listing All sources, Design, Tech, and Visuals above the source and settings actions" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Timeline Settings</h2>
    <p class="screenshot-card__body">
      Tick the sources that belong in the timeline.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/timeline-settings.webp" width="1080" height="2220" alt="Timeline settings for a Design timeline with notifications on, a 30-minute check interval, and three sources ticked" />
    </div>
  </figure>
</div>

## Read Posts and Browse Media

- **Open the original:** Tap a post to open it on its site, where you can read replies or interact.
- **Focus on one source:** Tap an author's name or avatar, or pick a source from the row at the top.
- **See only media:** Tap the grid button to show only posts with photos or videos. Each timeline remembers this choice.
- **Save media:** Open a photo or video full screen to save it, or choose **Save media** from the post's **⋮** menu.
- **Zoom:** Pinch on mobile, or hold `Ctrl`/`Cmd` and scroll on desktop.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Photos and Videos</h2>
    <p class="screenshot-card__body">
      The grid shows only posts with media.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/media-grid.webp" width="1080" height="2220" alt="Feed showing photo and video posts in a three-column grid" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">One Source</h2>
    <p class="screenshot-card__body">
      Tap the arrow beside the handle to see when it was last checked.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/source-details.webp" width="1080" height="2220" alt="Feed filtered to one Bluesky source, with its last check, newest post, check interval, account, and notification status" />
    </div>
  </figure>
</div>

## Choose When Nora Checks and Notifies

Nora checks each source once an hour by default. You can choose anything from every 15 minutes to once a day with **Check every**.

Notifications are off by default. Turn them on with **Notify me of new posts**.

You can set both at three levels, and the most specific one wins:

1. **One source:** Select it in Feed, then open its **⋮** menu.
2. **One timeline:** Open **Timeline settings**.
3. **Everything:** Open **Global feed settings**.

On Android and iOS, the system decides when background checks run, so posts and notifications can arrive late. TikTok sources are only checked while Nora is open. On desktop, Nora checks for as long as it's running, even when minimized.

## Use Your Logins

**Use my logins** in **Global feed settings** is on by default. If you're logged in to X, Instagram, Reddit, or Facebook in a [Nora profile](/nora/features/#account-isolation), Feed uses that account to check sources on the same network. Updates are more reliable this way, but the site can see which accounts you follow.

If you have more than one profile, you can choose which one to use for each network. Turn **Use my logins** off to check everything without an account. The Anonymous profile is never used.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Global Feed Settings</h2>
    <p class="screenshot-card__body">
      Defaults for every source, and the account to use for each network.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/feed-settings.webp" width="1080" height="2220" alt="Global feed settings with check interval, posts kept per source, Use my logins, and an account choice for each network" />
    </div>
  </figure>
</div>

## If a Source Stops Updating

Select the source in Feed and tap the arrow beside its handle to see its last check and any error.

- **The site asked you to log in:** Log in to it in any Nora profile and keep **Use my logins** on.
- **The site asked to slow down:** Nora tries again in an hour. A longer **Check every** interval makes this less likely.
- **Instagram still fails:** Set **Read Instagram from imginn** to **When Instagram fails** or **First, then Instagram**. This works only while Nora is open, and imginn may ask you to confirm that you're not a robot.
- **X still fails:** Set **Read X from Nitter** to **When X fails** or **First, then X**, then add at least one Nitter instance.

Both alternatives are off by default and are in **Global feed settings**. They're run by third parties, which can see the profiles Nora asks them for.

## Manage and Back Up Sources

**Manage sources** lists everything you follow. Search it, filter by network, sort it, or remove a source. Removing a source also removes its posts from Feed.

To move your sources elsewhere:

- **OPML:** Choose **⋮ → Export sources…** in **Manage sources**. Timelines become folders.
- **Settings backup:** Sources and timelines are included when you export from **Settings → Backup**.
- **Sync:** With Nora's optional sync on, sources and timelines sync across devices. Notification choices stay on each device.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Manage Sources</h2>
    <p class="screenshot-card__body">
      Each row shows the latest post and the last successful check.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/manage-sources.webp" width="1080" height="2220" alt="Manage sources screen listing eight sources with search, sorting, and network filters" />
    </div>
  </figure>
</div>

## Storage and Other Settings

These are in **Global feed settings**:

- **Posts kept per source:** 100 by default, and up to 1,000. Older posts are removed.
- **Media storage:** Up to 1 GB by default. Media from the oldest posts is removed first, or choose **Clear media** to remove it all.
- **Download media only on Wi-Fi:** On by default. On mobile data, photos and videos load when you view them instead of ahead of time.
- **Include Instagram Reels:** Turn this off to keep photos and carousels but hide Reels.
- **Show Feed on new tab page:** Turn this off to hide the shortcut.

## Turn Feed Off

Turn off **Feed** in **Settings → Preferences**. Nora stops checking your sources and closes any open Feed tabs. Your sources are kept for when you turn it back on.
