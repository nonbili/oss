---
title: 自定义样式和脚本
description: 在 Nora 中隐藏社交网站的部分内容，并添加你自己的 CSS 和 JavaScript。
sidebar:
  order: 8
---
Nora 提供了一些开关，用来隐藏常见的干扰内容。你也可以为任何网站添加自己的 CSS 和 JavaScript。

## 使用内置选项

打开 **设置 → 服务**。每个网站的选项显示在其名称下方：

- **Facebook：** 隐藏动态。
- **Reddit：** 隐藏游戏帖子，或在 Android 和 iOS 上打开旧版 Reddit。
- **X：** 隐藏主页时间线标签、Grok、推荐内容或互动数据。你还可以默认从 **关注** 开始浏览，并优先显示最新的搜索结果。

安装 Nora 后，只有 **滚动时隐藏 X 底部导航栏** 是开启的。你也可以在这里关闭某个网站，将它从新标签页中移除。

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">服务</h2>
    <p class="screenshot-card__body">
      各个网站的选项，其中 X 的选项最多。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/services.webp" width="1080" height="2220" alt="Nora 的“服务”设置，显示 X 的各项开关，包括“隐藏 X 的 Grok 界面”和“隐藏 X 互动数据”" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">用户样式和脚本</h2>
    <p class="screenshot-card__body">
      开启或关闭你自己的样式和脚本。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/styles.webp" width="1080" height="2220" alt="Nora 的“用户样式和脚本”页面，列出示例自定义样式和脚本，每一项都有开关" />
    </div>
  </figure>
</div>

## 添加样式

1. 打开 **设置 → 用户样式和脚本**，点按 **添加样式**。
2. 输入名称，并在 **主机通配符** 中填写适用的网站。
3. 编写 CSS，或选择 **导入 CSS** 来载入文件。
4. 点按 **预览** 在当前标签页中试用，然后保存。

例如，下面的 CSS 会隐藏 X 帖子中的图片：

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">编辑自定义样式</h2>
    <p class="screenshot-card__body">
      选择网站、跳过部分页面，并预览效果。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/style-editor.webp" width="1080" height="2220" alt="Nora 的自定义样式编辑器，包含名称、主机通配符、排除路径和 CSS 输入框" />
    </div>
  </figure>
</div>

## 选择适用范围

多个条目之间用英文逗号分隔。

| **主机通配符** | 匹配范围 |
| --- | --- |
| `reddit.com` | `reddit.com`。样式也会匹配 `www.reddit.com`，但脚本不会。 |
| `*.reddit.com` | 所有子域名，例如 `www.reddit.com` 和 `old.reddit.com` |

如需跳过这些网站上的部分页面，请使用 **排除路径**。Nora 会将每个条目与网址的完整路径和查询参数进行比较，`*` 可匹配任意内容：

| **排除路径** | 跳过范围 |
| --- | --- |
| `/groups/*` | `/groups/` 下的所有页面 |
| `*search_results*` | 路径或查询参数中包含 `search_results` 的所有页面 |

## 添加脚本

在同一页面点按 **添加脚本**。每次加载匹配的页面时，脚本会运行一次。点按 **运行** 可在当前标签页中试用。

**固定到工具栏** 会在匹配网站的工具栏中为脚本添加一个按钮，方便你在需要时运行。

你还可以导入用户脚本文件。Nora 会读取它的名称、`@match` 和 `@include` 网站以及排除项。对于 `@match`，Nora 只使用网站部分，不使用路径。Nora 不提供某些用户脚本所需的 `GM_` 函数，因此这些脚本可能无法运行。

如果脚本在你浏览网站的不同页面时持续运行，它可以调用 `noraUserScript.isExcluded()` 来检查是否应在当前页面暂停。

脚本可以读取和更改所匹配网站上的所有内容，包括你在该网站的账号。请只添加你信任的脚本。

## 如果出现问题

网站经常变化，样式或脚本可能会因此失效。请逐个关闭你的样式和脚本，找出原因。只针对一个网站的简短规则最容易修复。
