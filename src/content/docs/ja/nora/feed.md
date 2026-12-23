---
title: フィード
description: Nora に内蔵されたフィードリーダーで、複数のソーシャルネットワークのアカウントを 1 つの時系列タイムラインにまとめてフォローできます。
sidebar:
  order: 3.5
---
フィードは、選んだアカウントの新しい投稿を 8 つのソーシャルネットワークから集め、新しい順に表示します。多くのアカウントはログインなしでフォローできます。

フィードは Android、iOS、デスクトップで使えます。新しいタブページ、または Nora の **⋮** メニューから開いてください。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">フィード</h2>
    <p class="screenshot-card__body">
      すべてのソースの投稿をまとめて表示します。未読の投稿には点が付きます。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/timeline.webp" width="1080" height="2220" alt="Bluesky と Mastodon のアカウントの投稿を 1 つのタイムラインに表示している Nora のフィード" />
    </div>
  </figure>
</div>

## フォローできるもの

Nora では、フォローするアカウントやコミュニティを **ソース** と呼びます。

| ネットワーク | ソース |
| --- | --- |
| Bluesky、Instagram、Threads、TikTok、X | プロフィール |
| Mastodon | すべてのサーバーのプロフィール |
| Reddit | サブレディットとユーザープロフィール |
| Facebook | ページ、プロフィール、グループ |

Facebook のほとんどのプロフィールとすべてのグループは、ログイン中のアカウントにしか投稿を表示しません。[ログインを使用する](#ログインを使用する)をご覧ください。

## ソースを追加する

**ページから:** プロフィールやコミュニティをタブで開き、**⋮** メニューから **@… をウォッチ** を選びます。デスクトップでは、**@… をウォッチ** はタブのメニューにあります。もう一度選ぶとウォッチを解除できます。

**リンクから:** フィードで上部のタイムライン名をタップし、**ソースを追加** を選びます。プロフィールのリンクを 1 行に 1 つずつ貼り付けると、認識されたリンクを追加前に確認できます。

**ファイルから:** 同じメニューから **ソースを管理** を開き、**⋮ → ソースをインポート…** を選びます。OPML ファイルか、プロフィールのリンクを 1 行に 1 つずつ書いた `.txt` ファイルをインポートできます。OPML のフォルダーはタイムラインになります。インポートされるのは上記のネットワークのリンクだけで、それ以外の RSS フィードはスキップされます。

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">ウォッチ</h2>
    <p class="screenshot-card__body">
      現在のタブで開いているプロフィールをウォッチします。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/watch-menu.webp" width="1080" height="2220" alt="Bluesky のプロフィールで開いた Nora の ⋮ メニュー。「@bsky.app をウォッチ」はオフになっている" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">ソースを追加</h2>
    <p class="screenshot-card__body">
      複数のプロフィールのリンクをまとめて貼り付けられます。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/add-sources.webp" width="1080" height="2220" alt="「ソースを追加」ダイアログ。貼り付けた 3 つのリンクが Bluesky、Mastodon、Reddit のソースとして認識されている" />
    </div>
  </figure>
</div>

## ソースをタイムラインに整理する

タイムラインを使うと、友だち、ニュース、趣味を分けておけます。フィード上部のタイムライン名をタップして切り替えるか、**新しいタイムライン** を選んで作成します。

1 つのソースが入るタイムラインは一度に 1 つだけです。別のタイムラインに追加すると、そちらに移動します。**すべてのソース** には常にすべてが表示されます。

**タイムライン設定** では、タイムラインの名前、絵文字、ソース、通知、確認の頻度を変更できます。タイムラインを削除しても、そのソースは **すべてのソース** に残ります。

新しいタブページからタイムラインを直接開けるようにするには、そのタイムラインに切り替えて、タイムラインメニューから **新しいタブページに固定** を選びます。

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">タイムラインメニュー</h2>
    <p class="screenshot-card__body">
      タイムラインの切り替え、ソースの追加、設定の表示ができます。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/timeline-menu.webp" width="1080" height="2220" alt="フィードのタイムラインメニュー。「すべてのソース」、Design、Tech、Visuals が並び、その下にソースと設定の操作がある" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">タイムライン設定</h2>
    <p class="screenshot-card__body">
      タイムラインに入れるソースにチェックを付けます。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/timeline-settings.webp" width="1080" height="2220" alt="Design タイムラインの「タイムライン設定」。通知はオン、確認間隔は 30 分で、3 つのソースにチェックが付いている" />
    </div>
  </figure>
</div>

## 投稿を読む、メディアを見る

- **元の投稿を開く:** 投稿をタップすると元のサイトで開き、返信を読んだり反応したりできます。
- **1 つのソースに絞る:** 投稿者の名前かアバターをタップするか、上部の列からソースを選びます。
- **メディアだけを見る:** グリッドボタンをタップすると、写真や動画のある投稿だけが表示されます。この選択はタイムラインごとに記憶されます。
- **メディアを保存する:** 写真や動画を全画面で開いて保存するか、投稿の **⋮** メニューから **メディアを保存** を選びます。
- **ズームする:** モバイルではピンチ操作、デスクトップでは `Ctrl`/`Cmd` を押しながらスクロールします。

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">写真と動画</h2>
    <p class="screenshot-card__body">
      グリッドにはメディアのある投稿だけが表示されます。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/media-grid.webp" width="1080" height="2220" alt="写真と動画の投稿を 3 列のグリッドで表示しているフィード" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">1 つのソース</h2>
    <p class="screenshot-card__body">
      ハンドルの横の矢印をタップすると、最後に確認した日時がわかります。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/source-details.webp" width="1080" height="2220" alt="1 つの Bluesky ソースに絞り込んだフィード。最後の確認、最新の投稿、確認間隔、アカウント、通知の状態が表示されている" />
    </div>
  </figure>
</div>

## 確認と通知のタイミングを選ぶ

Nora は、デフォルトで各ソースを 1 時間に 1 回確認します。**確認間隔** で、15 分ごとから 1 日 1 回までの間で選べます。

通知はデフォルトでオフです。**新しい投稿を通知** でオンにできます。

どちらも 3 つのレベルで設定でき、対象がより限定された設定が優先されます。

1. **1 つのソース:** フィードでソースを選び、その **⋮** メニューを開きます。
2. **1 つのタイムライン:** **タイムライン設定** を開きます。
3. **すべて:** **フィード設定（全体）** を開きます。

Android と iOS では、バックグラウンドでの確認のタイミングはシステムが決めるため、投稿や通知が遅れて届くことがあります。TikTok のソースは、Nora を開いている間だけ確認されます。デスクトップでは、最小化していても、Nora の実行中は確認が続きます。

## ログインを使用する

**フィード設定（全体）** の **自分のログインを使用** は、デフォルトでオンです。[Nora のプロファイル](/ja/nora/features/#アカウントの分離)で X、Instagram、Reddit、Facebook にログインしている場合、フィードは同じネットワークのソースの確認にそのアカウントを使います。更新はより安定しますが、どのアカウントをフォローしているかがサイト側にわかります。

プロファイルが複数ある場合は、ネットワークごとに使うものを選べます。アカウントを使わずにすべてを確認するには、**自分のログインを使用** をオフにします。匿名プロファイルが使われることはありません。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">フィード設定（全体）</h2>
    <p class="screenshot-card__body">
      すべてのソースのデフォルト設定と、ネットワークごとに使うアカウントです。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/feed-settings.webp" width="1080" height="2220" alt="「フィード設定（全体）」の画面。確認間隔、ソースごとの投稿保存数、「自分のログインを使用」、ネットワークごとのアカウントの選択が表示されている" />
    </div>
  </figure>
</div>

## ソースが更新されなくなったら

フィードでソースを選び、ハンドルの横の矢印をタップすると、最後の確認とエラーの内容を確認できます。

- **サイトからログインを求められた:** Nora のいずれかのプロファイルでそのサイトにログインし、**自分のログインを使用** をオンのままにします。
- **サイトからアクセスを控えるよう求められた:** Nora は 1 時間後に再試行します。**確認間隔** を長くすると起こりにくくなります。
- **Instagram がまだ失敗する:** **Instagram を imginn から読み込む** を **Instagram が失敗したとき** または **最初に使用し、次に Instagram** に設定します。これは Nora を開いている間だけ機能します。また、imginn でロボットではないことの確認を求められる場合があります。
- **X がまだ失敗する:** **X を Nitter から読み込む** を **X が失敗したとき** または **最初に使用し、次に X** に設定し、Nitter インスタンスを 1 つ以上追加します。

どちらの代替手段もデフォルトではオフで、**フィード設定（全体）** にあります。第三者が運営しているため、Nora がどのプロフィールを要求したかが運営者にわかります。

## ソースの管理とバックアップ

**ソースを管理** には、フォローしているものがすべて表示されます。検索、ネットワークでの絞り込み、並べ替え、ソースの削除ができます。ソースを削除すると、その投稿もフィードから削除されます。

ソースを別の場所に移すには:

- **OPML:** **ソースを管理** で **⋮ → ソースをエクスポート…** を選びます。タイムラインはフォルダーになります。
- **設定のバックアップ:** **設定 → バックアップ** からエクスポートすると、ソースとタイムラインも含まれます。
- **同期:** Nora のオプションの同期をオンにすると、ソースとタイムラインがデバイス間で同期されます。通知の設定は各デバイスに残ります。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">ソースを管理</h2>
    <p class="screenshot-card__body">
      各行に、最新の投稿と最後に成功した確認が表示されます。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/feed/manage-sources.webp" width="1080" height="2220" alt="「ソースを管理」の画面。8 つのソースと、検索、並べ替え、ネットワークの絞り込みが表示されている" />
    </div>
  </figure>
</div>

## 保存容量とその他の設定

これらは **フィード設定（全体）** にあります。

- **ソースごとの投稿保存数:** デフォルトは 100 件、最大 1,000 件です。古い投稿は削除されます。
- **メディアの保存容量:** デフォルトは最大 1 GB です。最も古い投稿のメディアから順に削除されます。すべて削除するには **メディアを消去** を選びます。
- **Wi-Fi 接続時のみメディアをダウンロード:** デフォルトでオンです。モバイルデータ通信では、写真や動画は事前にではなく、表示したときに読み込まれます。
- **Instagram の Reels を含める:** オフにすると、写真とカルーセルは残り、リールは表示されなくなります。
- **新しいタブページにフィードを表示:** オフにすると、ショートカットが非表示になります。

## フィードをオフにする

**設定 → 環境設定** で **フィード** をオフにします。Nora はソースの確認を停止し、開いているフィードのタブを閉じます。ソースは保持されるので、オンに戻せばまた使えます。
