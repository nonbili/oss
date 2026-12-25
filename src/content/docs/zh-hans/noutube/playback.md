---
title: 播放和无干扰模式
description: 在 NouTube 中后台播放视频、将接下来的视频加入队列、设置播放速度和画质、使用睡眠定时器，以及隐藏 Shorts、评论或频道。
sidebar:
  order: 3.3
---
NouTube 为 YouTube 增加了播放控制功能，并让你隐藏不想看到的部分。**设置** 中有两个 **偏好设置** 条目。本页介绍的选项位于顶部的 **YouTube** 下方。

## 后台播放

开始播放视频或歌曲，然后切换到其他应用或关闭屏幕。播放会继续，无需开启任何设置。

你可以在通知或锁定屏幕上控制播放。要选择按钮，请打开 **设置 → 外观**：

- **Android：** 在 **媒体通知按钮** 下开启你需要的按钮。Android 最多在播放按钮旁显示四个。
- **iOS：** 在 **Lock screen buttons** 下开启 **显示“快退”按钮** 和 **显示“快进”按钮**，即可在视频内快退和快进。关闭它们则改为切换到上一个或下一个视频。

![Android 媒体控件中的 NouTube 视频，带有上一个、下一个、快退和快进按钮](/screenshots/noutube/playback/media-notification.webp "使用其他应用时，播放仍会继续。")
![NouTube 的媒体通知按钮设置，其中四个按钮已开启](/screenshots/noutube/playback/media-buttons.webp "选择媒体通知中的按钮。")

## 设置速度和画质

NouTube 会记住你选择的速度和画质，并用于之后的视频。如果某个视频没有该画质，YouTube 会自行选择。

你可以在 YouTube 自带的播放器菜单中更改这两项。如需将它们放在工具栏中，请开启以下按钮：

- **Android：** 在 **设置 → 外观 → 工具栏按钮** 中，开启 **播放速度** 和 **视频画质**。
- **iOS 和桌面端：** 在同一位置，开启 **Show playback speed control** 和 **Show video quality control**。

速度范围为 0.25x 到 4x。

![NouTube 的工具栏按钮设置，“播放速度”、“视频画质”和“睡眠定时器”已开启](/screenshots/noutube/playback/toolbar-buttons.webp "在 Android 上，拖动手柄可更改顺序。")
![NouTube 的“播放速度”对话框，速度从 0.25x 到 4x](/screenshots/noutube/playback/speed.webp "点按工具栏中的速度即可更改。")

## 用小窗口继续观看

在 Android 上，**偏好设置** 中有两个选项，默认均为关闭。

- **迷你播放器：** 从视频返回后，视频会在角落里继续播放，你可以同时浏览 YouTube。你可以将它拖到任意位置、点按它返回视频，或将它关闭。
- **画中画：** 在视频播放时离开 NouTube，视频会在其他应用上方的悬浮窗口中继续播放。此功能需要 Android 8 或更高版本，不适用于 YouTube Music。

在 iOS 上，请在离开应用之前点按工具栏中的画中画按钮。在桌面端，请选择 **⋮ → 画中画**。

![NouTube 的迷你播放器在 Blender 频道页面上方播放视频](/screenshots/noutube/playback/mini-player.webp "浏览时，迷你播放器会留在角落。")
![NouTube 视频在 Android 主屏幕上的悬浮窗口中播放](/screenshots/noutube/playback/picture-in-picture.webp "画中画可显示在其他应用上方。")

## 设置睡眠定时器

睡眠定时器可在 Android 上使用。打开 **设置 → 工具 → 睡眠定时器**，然后选择 15、30、45 或 60 分钟，或自行输入时间，最长 24 小时。时间到后，NouTube 会暂停播放。

定时器运行期间，工具栏中会出现一个月亮按钮。点按它可查看剩余时间、取消定时器或重新设置。如需始终显示该按钮，请在 **工具栏按钮** 中开启 **睡眠定时器**。

![NouTube 的“睡眠定时器”对话框，包含 15、30、45 和 60 分钟按钮，以及自定义分钟数的输入框](/screenshots/noutube/playback/sleep-timer.webp "选择时间，或自行输入。")

## 跳过广告和赞助片段

- **拦截广告：** 默认开启。你可以将其关闭，以支持创作者。
- **Sponsor block：** 默认开启。它会跳过由 SponsorBlock 社区标记的赞助内容、片头和其他片段。为了查找这些片段，NouTube 会将视频 ID 发送到 `sponsor.ajay.app`。

## 将视频加入队列或循环播放

要在 YouTube 上连续播放视频，请打开视频的 **⋮** 菜单，然后点按 **Add to queue**。工具栏中随即会出现队列按钮。点按它可以调整顺序、移除视频或清空列表。YouTube Music 有自己的队列。

关闭 NouTube 后，队列会一直保留，直到你将其清空。在 Android 和 iOS 上，在 **NouTube** 偏好设置中开启 **Open queue on launch**，即可在打开应用时继续播放队列。

要循环播放一个视频，请先在 **设置 → 外观** 中将循环按钮添加到工具栏。它在 Android 上名为 **Loop**，在 iOS 和桌面版上名为 **Show Loop button in toolbar**。然后在视频页面点按它。

![NouTube 的队列，其中有三个视频和用于调整顺序的箭头](/screenshots/noutube/playback/queue.webp "使用箭头调整接下来播放的内容。")

## 阻止播放下一个视频

开启 **禁用自动播放** 后，视频结束时 YouTube 不会再播放推荐视频。你的播放队列和播放列表仍会继续播放。

在 Android 和 iOS 上，开启 **返回跳过已观看的视频** 后，返回按钮会直接回到你之前所在的页面，而不是逐个经过你看过的每个视频。该选项位于 **NouTube** 的偏好设置中。

## 隐藏让你分心的内容

使用 **无干扰模式** 下方的开关：

| 开关 | 隐藏的内容 |
| --- | --- |
| **在时间线中隐藏 Shorts 短视频** | 订阅源和其他列表中的 Shorts。默认开启。 |
| **在导航栏中隐藏 Shorts 短视频** | Shorts 标签 |
| **隐藏首页订阅源** | YouTube 首页上的视频 |
| **隐藏相关视频** | 视频旁边或下方的推荐内容 |
| **隐藏片尾画面** | 视频结尾或暂停时显示在画面上的推荐内容 |
| **隐藏合辑播放列表** | YouTube 为你生成的合辑 |
| **隐藏社区帖子** | 频道的文字和图片帖子 |
| **隐藏询问 Gemini 按钮** | 视频下方用于打开 Gemini 的按钮 |
| **隐藏评论** | 视频下方的评论 |

如需显示视频中的普通画面，而不是创作者设置的图片，请在 **避免使用诱导性缩略图** 中选择一帧。

## 屏蔽频道和关键词

打开 **设置 → 屏蔽列表**：

- **频道：** 输入频道的名称、标识名或网址，必须完全一致。这会隐藏该频道的视频和社区帖子。
- **关键词：** 输入字词或短语。NouTube 会隐藏标题中包含它的所有视频，即使它只是某个较长单词的一部分。

使用条目旁边的开关可将其关闭，而无需删除。

![NouTube 的“无干扰模式”设置，包含 Shorts、首页订阅源、相关视频、片尾画面和评论的开关](/screenshots/noutube/playback/distraction-free.webp "只隐藏你不想看到的部分。")
![NouTube 的“屏蔽列表”，包含一个已屏蔽的频道以及关键词 reaction 和 spoiler](/screenshots/noutube/playback/blocklist.webp "屏蔽某个频道，或标题中含有特定字词的视频。")

如需隐藏此处未列出的内容，请添加你自己的[样式或脚本](/zh-hans/noutube/customization/)。
