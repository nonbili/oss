---
title: 自定义样式和脚本
description: 在 NouTube 中为 YouTube 和 YouTube Music 添加你自己的 CSS 和 JavaScript。
sidebar:
  order: 8
---
NouTube 提供了一些开关，用来隐藏 Shorts、评论以及 YouTube 的其他部分。相关说明请参阅[播放和无干扰模式](/zh-hans/noutube/playback/)。对于其他内容，你可以在 **设置 → 用户样式和脚本** 中添加自己的 CSS 和 JavaScript。

## 添加样式

1. 点按 **添加样式**，然后输入名称。
2. 编写 CSS，或点按文件夹按钮来载入文件。
3. 点按 **保存**。

例如，下面的 CSS 会将视频缩略图变成灰色：

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

样式会同时应用于 YouTube 和 YouTube Music。YouTube 在手机和电脑上使用不同的页面，因此为其中一种编写的样式在另一种上可能无效。

## 添加脚本

1. 点按 **添加脚本**，然后输入名称。
2. 编写 JavaScript，或点按文件夹按钮来载入文件。
3. 点按 **运行** 在当前页面上试用，然后点按 **保存**。

例如，下面的脚本会滚动回页面顶部：

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

每个脚本有两个选项：

- **固定到工具栏：** 在工具栏中添加一个按钮，方便你在需要时运行脚本。如果固定了多个脚本，该按钮会打开一个列表。
- **文档启动时运行：** 在页面构建之前运行脚本。适用于需要在 YouTube 加载前进行更改的脚本。桌面端暂不支持此选项。

已开启的脚本也会在每次加载页面时运行，包括已固定的脚本。从一个视频转到另一个视频通常不会加载新页面，因此脚本不会再次运行。

![NouTube 的自定义样式编辑器，其中的样式名为 Gray thumbnails](/screenshots/noutube/customization/style-editor.webp "样式只需要一个名称和一些 CSS。")
![NouTube 的自定义脚本编辑器，其中的脚本名为 Back to top，已固定到工具栏](/screenshots/noutube/customization/script-editor.webp "保存之前，先用“运行”试用脚本。")

## 导入用户脚本

载入用户脚本文件时，NouTube 会读取它的名称和运行时机。NouTube 会忽略 `@match` 规则，因此脚本在 YouTube 和 YouTube Music 上都会运行。NouTube 不提供某些用户脚本所需的 `GM_` 函数，因此这些脚本可能无法运行。

脚本可以读取和更改 YouTube 上的所有内容；如果你已登录，也包括你的账号。请只添加你信任的脚本。

## 备份样式和脚本

**设置 → 导入和导出** 中的 **导出设置** 会将你的样式和脚本与设置一起保存。请参阅[同步与备份](/zh-hans/noutube/sync-and-backup/)。

## 如果出现问题

YouTube 经常变化，样式或脚本可能会因此失效。请使用 **用户样式和脚本** 中的开关逐个关闭它们，找出原因。简短的规则最容易修复。
