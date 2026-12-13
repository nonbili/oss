---
title: Install
description: Download and install Tmiix on desktop or mobile.
sidebar:
  order: 2
---

## Desktop

Download the latest build for Linux, macOS, or Windows from [GitHub Releases](https://github.com/nonbili/tmiix/releases/latest).

## Mobile

Tmiix for Android, iPhone, and iPad is coming to Google Play and the App Store.

## Build from source

Tmiix is built with Go, [Bun](https://bun.sh/), and [Wails v3](https://v3.wails.io/):

```sh
git clone https://github.com/nonbili/tmiix.git
cd tmiix
wails3 dev    # live development mode
wails3 build  # production build in build/bin/
```

See the [README](https://github.com/nonbili/tmiix#readme) for platform requirements and the Android and iOS builds.

## After install

- Open **SSH keys** in the app menu to create or import a key, then add its public key to your server's authorized keys.
- Use **Add SSH server** to enter the host, port, user name, and key.
- Pick a server in the sidebar to list and attach to its tmux sessions.
