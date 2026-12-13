---
title: Privacy Policy
description: How Tmiix handles your data on Android, iOS, and desktop.
sidebar:
  order: 3
---

_Last updated December 13, 2026_

Tmiix is a tmux and SSH client made by Nonbili Inc. This policy covers the Tmiix apps for Android, iOS, iPadOS, and desktop.

## The short version

Tmiix does not collect, sell, or share any personal data. It has no accounts, no ads, no analytics, and no crash reporting. Nonbili runs no servers that Tmiix talks to. Everything you enter stays on your device, and Tmiix only connects to the SSH servers you add.

## Data stored on your device

Tmiix stores the following in its private app storage on your device:

- **Servers**: the host names, ports, user names, and key choices you enter.
- **SSH keys**: private keys you create or import, and the host keys of servers you connect to (known hosts).
- **Snippets and settings**: your saved commands, key row, and appearance settings.
- **Key passphrases** (Android, optional): if you choose to unlock a key with biometrics, its passphrase is encrypted with a key in the Android Keystore that only a strong biometric scan can use.

This data is never sent to Nonbili. It is removed when you uninstall the app.

## Network connections

Tmiix connects only to the SSH servers you add, using the SSH protocol, which encrypts everything sent between your device and the server. What you type, the terminal output, port forwards you set up, and any files you paste are exchanged only with your own servers.

## Permissions

- **Network access**: to connect to your SSH servers.
- **Local network** (iOS): to reach servers on your local network.
- **Biometrics** (Android, optional): to unlock SSH keys you protect with a fingerprint or face.
- **Notifications** (Android): to show that port forwarding is running in the background.

Tmiix does not access your location, camera, microphone, contacts, or photos.

## Children

Tmiix is a tool for developers and system administrators. It is not directed at children and collects no data from anyone.

## Changes to this policy

If this policy changes, the new version will be posted on this page with a new date.

## Contact

Questions about this policy: open an issue at [github.com/nonbili/tmiix](https://github.com/nonbili/tmiix/issues).
