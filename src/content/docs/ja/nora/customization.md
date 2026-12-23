---
title: カスタムスタイルとスクリプト
description: Nora でソーシャルサイトの不要な部分を隠したり、独自の CSS や JavaScript を追加したりする方法。
sidebar:
  order: 8
---
Nora には、気が散りやすい要素を非表示にするスイッチがあります。どのサイトにも、独自の CSS や JavaScript を追加できます。

## 用意されている設定を使う

**設定 → サービス** を開きます。サイトごとの設定は、サイト名の下に表示されます。

- **Facebook:** フィードを非表示にします。
- **Reddit:** ゲーム投稿を非表示にします。Android と iOS では、旧版の Reddit で開くこともできます。
- **X:** ホームのタイムラインのタブ、Grok、おすすめ、エンゲージメント数を非表示にします。最初に **フォロー中** を開いたり、検索結果を新しい順に表示したりすることもできます。

Nora のインストール時にオンになっているのは **スクロール時に X の下部ナビゲーションバーを非表示** だけです。ここでサイトをオフにすると、新しいタブページから取り除けます。

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">サービス</h2>
    <p class="screenshot-card__body">
      サイトごとの設定です。X の項目が最も多くあります。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/services.webp" width="1080" height="2220" alt="Nora の「サービス」設定。「X の Grok UI を非表示」や「X のエンゲージメント数を非表示」など、X 用のスイッチが並んでいる" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">ユーザースタイルとスクリプト</h2>
    <p class="screenshot-card__body">
      自分で追加したスタイルとスクリプトのオンとオフを切り替えます。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/styles.webp" width="1080" height="2220" alt="Nora の「ユーザースタイルとスクリプト」ページ。カスタムスタイルとスクリプトの例が、それぞれスイッチ付きで並んでいる" />
    </div>
  </figure>
</div>

## スタイルを追加する

1. **設定 → ユーザースタイルとスクリプト** を開き、**スタイルを追加** をタップします。
2. 名前を入力し、対象のサイトを **ホストの glob パターン** に入力します。
3. CSS を書くか、**CSS をインポート** を選んでファイルを読み込みます。
4. **プレビュー** をタップして現在のタブで試し、問題がなければ保存します。

たとえば、次の CSS は X の投稿の画像を非表示にします。

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">カスタムスタイルを編集</h2>
    <p class="screenshot-card__body">
      対象のサイトや除外するページを指定し、結果をプレビューできます。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/style-editor.webp" width="1080" height="2220" alt="Nora のカスタムスタイル編集画面。名前、ホストの glob パターン、除外パス、CSS の入力欄がある" />
    </div>
  </figure>
</div>

## 適用する場所を選ぶ

複数指定する場合は、カンマで区切ります。

| **ホストの glob パターン** | 一致する対象 |
| --- | --- |
| `reddit.com` | `reddit.com`。スタイルは `www.reddit.com` にも一致しますが、スクリプトは一致しません。 |
| `*.reddit.com` | `www.reddit.com` や `old.reddit.com` など、すべてのサブドメイン |

対象サイトの一部のページを除外するには、**除外パス** を使います。Nora は各項目をアドレスのパスとクエリの全体と照合します。`*` は任意の文字列に一致します。

| **除外パス** | 除外される対象 |
| --- | --- |
| `/groups/*` | `/groups/` 以下のすべてのページ |
| `*search_results*` | パスまたはクエリに `search_results` を含むすべてのページ |

## スクリプトを追加する

同じページで **スクリプトを追加** をタップします。スクリプトは、一致するページが読み込まれるたびに 1 回実行されます。現在のタブで試すには **実行** をタップします。

**ツールバーに固定** を使うと、一致するサイトのツールバーにスクリプトのボタンが追加され、必要なときに実行できます。

ユーザースクリプトのファイルをインポートすることもできます。Nora は、スクリプトの名前、`@match` と `@include` のサイト、除外設定を読み取ります。`@match` はサイトの部分だけを使い、パスは使いません。一部のユーザースクリプトが必要とする `GM_` 関数は提供していないため、そのようなスクリプトは動かないことがあります。

サイト内を移動している間も動き続けるスクリプトでは、`noraUserScript.isExcluded()` を呼び出すと、現在のページで一時停止すべきかどうかを確認できます。

スクリプトは、一致するサイトのすべての内容を読み取り、変更できます。そのサイトのアカウントも例外ではありません。信頼できるスクリプトだけを追加してください。

## うまく動かなくなったら

サイトは頻繁に変わるため、それに伴ってスタイルやスクリプトが動かなくなることがあります。スタイルとスクリプトを 1 つずつオフにして、原因を探してください。1 つのサイトだけを対象にした短いルールが、最も直しやすくなります。
