---
title: Profiles and Accounts
description: Use several accounts on the same site with Nora profiles, separate sessions per site, and browse without signing in.
sidebar:
  order: 3.6
---
A profile has its own cookies and site data. Sign in to one account in one profile and another account in a second profile, and both stay signed in. You can also keep a profile signed out.

## Add A Profile

Open **Settings → Profiles & Sessions** and tap **+**. Give the profile a name and a color, so you can tell its tabs apart.

The **⋮** menu next to each profile has these actions:

- **Edit:** Change the name or color.
- **Export profile cookies:** Save the profile's cookies as a file. The file can contain login sessions, so keep it private.
- **Clear data:** Sign out everywhere in this profile and close its tabs.
- **Delete:** Remove the profile, its data, and its tabs. The Default profile can't be deleted.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Profiles & Sessions</h2>
    <p class="screenshot-card__body">
      Your profiles, with session settings below.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="Nora's Profiles & Sessions settings with four profiles, One profile per site, and Hide sign-in prompts" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Choose a profile</h2>
    <p class="screenshot-card__body">
      Pick a profile at the top of a new tab, then open a site.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="Nora's new tab page with the profiles Auto, Default, Work, and Personal above the list of sites" />
    </div>
  </figure>
</div>

## Choose A Profile For A Tab

- **New tab:** Pick a profile at the top of the page before you open a site.
- **Tab that's already open:** Choose **Reopen in profile** from the **⋮** menu. On desktop, it's in the tab's menu.
- **Link on a page:** Long-press the link and choose **Open in profile**.

Links you open from a tab stay in that tab's profile.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Reopen in profile</h2>
    <p class="screenshot-card__body">
      Switch the current page to another account.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="Nora's Reopen tab in profile window, with Default selected for a Bluesky page" />
    </div>
  </figure>
</div>

## Separate Every Site Automatically

Turn on **One profile per site** in **Settings → Profiles & Sessions** to give each site its own session without creating profiles yourself. It's off by default.

New tabs then use **Auto**. A link opened from a site stays in that site's session, even if it leads to another site. You can still pick one of your own profiles for any tab.

Tap **Manage auto profiles** to see these sessions and delete the ones you no longer need. Deleting one signs you out of that site.

## Browse Without Signing In

Turn on **Hide sign-in prompts** in **Settings → Profiles & Sessions**. Nora adds an Anonymous profile that hides sign-in and open-in-app prompts on Facebook, Instagram, Threads, Tumblr, and X. Your other profiles don't change.

In this profile, Instagram opens as its desktop site, so you can keep scrolling through a public account's posts and play them. If a site doesn't work well this way, turn off **Hide sign-in prompts on this site** in its **⋮** menu.

To find public posts, open **⋮ → Tools → Search** and use **Search public posts**. It searches one network at a time through DuckDuckGo.

This mode hides prompts. It doesn't hide your IP address or unlock private accounts.

## Sign In With A Cookie

Some sites refuse to sign you in inside an app. If that happens, copy your session from a desktop browser:

1. On a computer, sign in to the site. Then copy the page request's `Cookie` header from the browser's developer tools, or export a `cookies.txt` file with a browser extension.
2. In Nora, open the same site in a tab.
3. Open **⋮ → Tools → Site Data** and tap **Inject cookie**.
4. Choose a profile, then paste the header or import the file.

Anyone who has these cookies can use your account. Don't share them, and delete the copies when you're done.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Site Data</h2>
    <p class="screenshot-card__body">
      Export, inject, or clear cookies for the site that's open.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="Nora's Site Data tools with buttons for Export cookies.txt, Inject cookie, and Clear site data" />
    </div>
  </figure>
</div>
