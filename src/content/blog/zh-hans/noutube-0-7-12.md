---
title: "NouTube 0.7.12 支持重新排列 Android 播放控件"
description: "在 Android 上将播放控件放到顺手的位置，在 Opus 下载中保留封面图，并支持 26 种应用语言。"
date: 2026-12-06
product: noutube
---

在 NouTube 0.7.12 中，你可以把**播放速度**和**视频画质**放到 Android 工具栏的最前面，看视频时随手就能调整。此次更新还为 Android 上的 Opus 下载添加了封面图，并将 NouTube 的支持语言扩展到 26 种。

## 让播放控件触手可及

在 Android 上，打开**设置 → 外观 → 工具栏按钮**。将**播放速度**和**视频画质**拖到列表顶部，观看视频时它们就会排在工具栏最前面。**睡眠定时器**、**播放队列**和**固定脚本**也可以在同一个列表中调整顺序。

在工具栏上横向滑动即可访问更多按钮。边缘渐隐效果会提示还有更多按钮可以滚动。默认情况下，播放控件位于末尾，这样当播放控件出现或消失时，你的导航按钮位置不会移动。

![Android 外观设置，工具栏按钮下的前两行已开启播放速度和视频画质，右侧显示拖动把手](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "将播放速度和视频画质拖到工具栏按钮列表的顶部。")
![竖屏播放 Big Buck Bunny 的 NouTube 观看页面，工具栏最前面是 1x 倍速和自动画质，可滚动按钮的末端带有渐隐效果](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "倍速和画质优先显示在观看页面的工具栏上，边缘渐隐提示还可以继续滑动查看更多按钮。")

## 在 Opus 下载中保留封面图

在 Android 上下载 Opus 格式的音频时，NouTube 会将曲目元数据和视频缩略图嵌入到 `.opus` 文件中。兼容的音频播放器打开文件时即可显示标题和封面图。

![VLC 音频播放器显示本地下载的 Big Buck Bunny Opus 文件，带有嵌入的缩略图封面、曲目标题和 Blender 艺术家标签](/blog/noutube-0-7-12/android-opus-cover-art.webp "在 VLC 中打开下载的 .opus 文件即可看到嵌入的封面图和曲目元数据。")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## 按频道过滤社区帖子

如果你已经屏蔽了某个频道，NouTube 现在除了隐藏它的视频外，也会一并从你的 YouTube 动态中隐藏该频道的社区帖子和投票。现有的频道屏蔽记录会自动生效。要添加其他频道，请打开**设置 → 屏蔽列表 → 频道**，然后输入频道名称、句柄或 URL。

## 支持 26 种语言

NouTube 现已支持阿拉伯语、荷兰语、爱沙尼亚语、希腊语、匈牙利语、韩语、拉脱维亚语、瑞典语和泰语。你可以在**设置 → 外观 → 语言**中选择应用语言。本次更新也补全了现有语言缺失的翻译。

你可以在 [Weblate](https://hosted.weblate.org/projects/noutube) 上协助改进翻译。

## 其他修复

- **隐藏询问 Gemini 按钮**现在不会再隐藏 YouTube 的赞和踩按钮。
- 在 Android 上，由 YouTube 播放器直接处理滑动进入全屏的手势，减少了手势冲突。
- 修复了在 Cookie 和睡眠定时器对话框中输入时文字不可见的问题。
- **存储到“照片”**在 iOS 上不再崩溃，且 iPad 上的 NouTube 工具栏不再与窗口控制按钮重叠。

[安装或更新 NouTube](/zh-hans/noutube/install/)或[在 GitHub 上查看 v0.7.12](https://github.com/nonbili/NouTube/releases/tag/v0.7.12)。
