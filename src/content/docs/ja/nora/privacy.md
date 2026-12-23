---
title: プライバシーとブロック
description: Nora の広告とトラッカーのブロック、リンクのクリーンアップ、WebRTC の漏洩防止、プロキシの設定。
sidebar:
  order: 3.7
---
Nora はデフォルトで広告とトラッカーをブロックし、リンクからトラッキング情報を取り除き、WebRTC による IP アドレスの漏洩を防ぎます。プロキシは必要に応じて使えます。

## 広告とトラッカーをブロックする

**設定 → 環境設定** の **ネットワークブロックリストを有効にする** は、既知の広告サーバーやトラッキングサーバーへのリクエストをブロックします。EasyList、EasyPrivacy、Brave のリストを使用し、デフォルトでオンです。最新のルールを取得するには **ブロックリストを更新** をタップします。

ページが正しく動かない場合は、そのページの **⋮** メニューで **このサイトの広告をブロック** をオフにします。デスクトップでは、タブのメニューにあります。他のサイトのブロックはオンのままです。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">環境設定</h2>
    <p class="screenshot-card__body">
      ブロックリスト、WebRTC、プロキシの設定はページの末尾にあります。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="Nora の「環境設定」。「ネットワークブロックリストを有効にする」と「WebRTC による IP 漏洩を防ぐ」がオン、「プロキシを有効にする」がオフになっている" />
    </div>
  </figure>
</div>

## リンクからトラッキングを取り除く

リンクを開くとき、共有するとき、コピーするときに、Nora は `fbclid`、`igsh`、`utm_source` などのトラッキングパラメータを取り除きます。設定は必要ありません。

## WebRTC による漏洩を防ぐ

WebRTC はブラウザでの通話に使われる技術です。サイトはこれを利用して、プロキシや VPN を使っていても実際の IP アドレスを調べることができます。**WebRTC による IP 漏洩を防ぐ** はこれを防ぐ設定で、デフォルトでオンです。

ほとんどの通話はそのまま使えます。つながらない場合は、**設定 → 環境設定** でこの設定をオフにし、ページを再読み込みしてください。

## プロキシを使う

Android と iOS では、**設定 → 環境設定** で **プロキシを有効にする** をオンにし、HTTP または SOCKS プロキシの情報を入力します。開いたサイトとフィードに適用されます。デスクトップアプリにはこの設定はありません。

- ユーザー名とパスワードはデバイスにのみ保存され、バックアップや同期には含まれません。
- Android では、ユーザー名とパスワードを設定している間、デバイス上の他のアプリもプロキシ接続を利用できます。
- iOS 16 で使えるのは HTTP プロキシだけで、適用されるのもフィードだけです。それ以外には iOS 17 以降が必要です。

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">プロキシ</h2>
    <p class="screenshot-card__body">
      ホストとポートを入力します。ユーザー名とパスワードは任意です。
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="Nora のプロキシ設定。HTTP と SOCKS の種類の選択と、ホスト、ポート、ユーザー名、パスワードの入力欄がある" />
    </div>
  </figure>
</div>

## サイトデータを消去する

1 つのサイトからログアウトしてデータを削除するには、そのサイトを開き、**⋮ → ツール → サイトデータ → サイトデータを消去** を選びます。影響を受けるのは現在のプロファイルだけです。プロファイル全体を消去する方法は[プロファイルとアカウント](/ja/nora/profiles/)をご覧ください。
