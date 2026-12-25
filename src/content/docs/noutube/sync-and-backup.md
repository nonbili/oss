---
title: Sync and Backup
description: What NouTube syncs between devices, what stays on your device, and how to back up and restore your library and settings.
sidebar:
  order: 8.5
---
Save backup files for free, or use NouTube's optional paid plan to sync your devices. Neither one includes your YouTube login, so you'll need to sign in again on a new device.

## What's Included

A backup is two files: one for your library and one for your settings.

| | Backup | Sync |
| --- | --- | --- |
| Library and folders | Library file | Yes |
| Settings | Settings file | Yes |
| Styles and scripts | Settings file | Yes |
| Blocklist | Settings file | No |
| Watch history | No | No |
| Queue | No | No |
| Downloaded files and folder | No | No |
| Proxy username and password | No | No |

The channels in your **Feeds** come from your library, so they move with it.

## Make A Backup

Open **Settings → Import & export**:

- **Export bookmarks to a CSV file** saves your library with its folders.
- **Export settings** saves your settings, blocklist, styles, and scripts in a JSON file.

![NouTube's Import & export page with three import options and two export options](/screenshots/noutube/sync-and-backup/import-export.webp "Export both files to back up your library and settings.")

## Restore A Backup

On the same page, use the option that matches the file:

- **Import a list of links** takes the CSV file. Its items are **added** to your library.
- **Import settings** takes the JSON file. Your current settings, blocklist, styles, and scripts are **replaced**.

NouTube warns you if the settings file contains custom scripts that are turned on. Only import files you trust.

To bring subscriptions and playlists from a Google account, see [Move Your YouTube Subscriptions](/noutube/library/#move-your-youtube-subscriptions).

## Sync Your Devices

1. Open **Settings → Sync** and tap **Login NouTube**. This is a NouTube account, not your Google account.
2. Check that your plan includes sync.
3. Sign in to the same account on your other devices.

Changes from all your devices are merged. If two devices change the same setting or style, NouTube keeps the change that's already synced and saves a copy of this device's version. You can restore that copy from the **Sync** page.

## Switch To Another Sync Account

If this device has data from a different NouTube account, sync pauses until you choose:

- **Use this account's data:** Replace what's on this device.
- **Merge this device into account:** Add what only this device has to the account.

NouTube keeps a backup of this device first, whichever you choose. To save it as files, tap **Export data from before the switch**.

To see how NouTube handles your data, read the [privacy policy](https://inks.page/p/privacy).
