---
title: プロファイルとアカウント
description: Nora のプロファイルで同じサイトの複数のアカウントを使い分ける方法、サイトごとにセッションを分ける方法、ログインせずに閲覧する方法。
sidebar:
  order: 3.6
---
プロファイルは、それぞれ独自の Cookie とサイトデータを持ちます。あるプロファイルで 1 つ目のアカウントに、別のプロファイルで 2 つ目のアカウントにログインすれば、両方ともログインしたままにできます。ログインしていないプロファイルを用意しておくこともできます。

## プロファイルを追加する

**設定 → プロファイルとセッション** を開き、**+** をタップします。タブを見分けられるように、プロファイルに名前と色を付けます。

各プロファイルの横にある **⋮** メニューでは、次の操作ができます。

- **編集:** 名前や色を変更します。
- **プロファイルの Cookie をエクスポート:** プロファイルの Cookie をファイルに保存します。ファイルにはログインセッションが含まれることがあるため、他人に渡さないでください。
- **データを消去:** このプロファイルのすべてのサイトからログアウトし、プロファイルのタブを閉じます。
- **削除:** プロファイルと、そのデータおよびタブを削除します。Default プロファイルは削除できません。

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">プロファイルとセッション</h2>
    <p class="screenshot-card__body">
      プロファイルの一覧と、その下にセッションの設定があります。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="Nora の「プロファイルとセッション」設定。4 つのプロファイル、「サイトごとに 1 つのプロファイル」、「ログイン案内を非表示」が表示されている" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">プロファイルを選ぶ</h2>
    <p class="screenshot-card__body">
      新しいタブの上部でプロファイルを選んでから、サイトを開きます。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="Nora の新しいタブページ。サイト一覧の上に「自動」、Default、Work、Personal のプロファイルが並んでいる" />
    </div>
  </figure>
</div>

## タブで使うプロファイルを選ぶ

- **新しいタブ:** サイトを開く前に、ページ上部でプロファイルを選びます。
- **すでに開いているタブ:** **⋮** メニューから **プロファイルで開き直す** を選びます。デスクトップでは、タブのメニューにあります。
- **ページ上のリンク:** リンクを長押しし、**プロファイルで開く** を選びます。

タブから開いたリンクは、そのタブと同じプロファイルで開きます。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">プロファイルで開き直す</h2>
    <p class="screenshot-card__body">
      現在のページを別のアカウントに切り替えます。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="Nora の「タブをプロファイルで開き直す」ウィンドウ。Bluesky のページで Default が選択されている" />
    </div>
  </figure>
</div>

## すべてのサイトを自動で分ける

**設定 → プロファイルとセッション** で **サイトごとに 1 つのプロファイル** をオンにすると、自分でプロファイルを作らなくても、サイトごとに別々のセッションが使われます。デフォルトではオフです。

オンにすると、新しいタブでは **自動** が使われます。サイトから開いたリンクは、別のサイトへのリンクであっても、元のサイトのセッションで開きます。どのタブでも、自分で作ったプロファイルを選ぶことは引き続きできます。

**自動プロファイルを管理** をタップすると、これらのセッションを確認し、不要なものを削除できます。削除すると、そのサイトからログアウトされます。

## ログインせずに閲覧する

**設定 → プロファイルとセッション** で **ログイン案内を非表示** をオンにします。Anonymous プロファイルが追加され、Facebook、Instagram、Threads、Tumblr、X でログインやアプリで開く案内が非表示になります。他のプロファイルは変わりません。

このプロファイルでは Instagram が PC 版サイトで開くため、公開アカウントの投稿をスクロールし続けたり、再生したりできます。うまく動かないサイトがある場合は、そのサイトの **⋮** メニューで **このサイトのログイン案内を非表示** をオフにしてください。

公開投稿を探すには、**⋮ → ツール → 検索** を開いて **公開投稿を検索** を使います。DuckDuckGo を通じて、一度に 1 つのネットワークを検索します。

このモードは案内を非表示にするだけです。IP アドレスを隠したり、非公開アカウントを見られるようにしたりするものではありません。

## Cookie でログインする

一部のサイトでは、アプリ内からのログインが拒否されます。その場合は、デスクトップブラウザからセッションをコピーします。

1. パソコンでサイトにログインします。次に、ブラウザの開発者ツールでページのリクエストの `Cookie` ヘッダーをコピーするか、ブラウザ拡張機能で `cookies.txt` ファイルをエクスポートします。
2. Nora で、同じサイトをタブで開きます。
3. **⋮ → ツール → サイトデータ** を開き、**Cookie を挿入** をタップします。
4. プロファイルを選び、ヘッダーを貼り付けるか、ファイルをインポートします。

この Cookie を持っている人は、誰でもあなたのアカウントを使えます。共有はせず、終わったらコピーを削除してください。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">サイトデータ</h2>
    <p class="screenshot-card__body">
      開いているサイトの Cookie をエクスポート、挿入、消去します。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="Nora の「サイトデータ」ツール。「cookies.txt をエクスポート」、「Cookie を挿入」、「サイトデータを消去」のボタンがある" />
    </div>
  </figure>
</div>
