---
title: NouTube
description: "Använd YouTube och YouTube Music utan annonser. NouTube ger bakgrundsuppspelning, nedladdningar och ett bibliotek som inte kräver konto, på Android, iOS och dator."
sidebar:
  order: 1
head:
  - tag: title
    content: "NouTube: Annonsfri app för YouTube och YouTube Music | Nonbili OSS"
---
<div class="product-overview-header">
  <img class="product-overview-header__logo" src="/app-logos/noutube.png" alt="NouTube logo" />
  <p class="product-overview-header__meta">Android, iOS, desktop och tillägg</p>
</div>

NouTube är en app för Android, iOS, desktop och webbläsartillägg för YouTube och YouTube Music.

Den wrappar YouTubes och YouTube Musics mobilwebbappar och lägger till native beteende ovanpå, inklusive annonsblockering, krokar för uppspelningskontroll, nedladdningsstöd, RSS-flöden och offline-vänlig bibliotekshantering.

## Höjdpunkter

- Inga annonser
- [Bakgrundsuppspelning](/sv/noutube/playback/)
- Stöd för video och musik i en app
- Biblioteks- och historikhantering utan att logga in
- [Videonedladdningar](/sv/noutube/downloads/)
- RSS-flödesläsare för YouTube-kanaler
- Stöd för livechatt
- [Egen CSS och JavaScript](/sv/noutube/customization/)

## Plattformar

- **Android**: Tillgänglig på F-Droid och som direkta APK-releaser på GitHub.
- **iOS**: Tillgänglig via TestFlight-beta.
- **Desktop**: Native installerare för Linux, macOS och Windows.
- **Webbläsartillägg**: Manifest V3-tillägg för Mozilla Firefox och Google Chrome.

Desktop-bygget följer samma produktmodell som mobilappen, med native installerare för större skärmar.

## Första Körningen

Efter installation ser en praktisk första inställning ut så här:

1. Öppna YouTube eller YouTube Music inuti appen.
2. Kontrollera uppspelningsbeteendet, särskilt bakgrundsuppspelning om det är ditt huvudsakliga användningsområde.
3. Konfigurera ditt bibliotek, historik, flöden och nedladdningsinställningar.
4. Lägg till anpassad CSS först efter att ha bekräftat att standardupplevelsen fungerar för dig.

## Länkar Som Stöds

NouTube är konfigurerad för att hantera dessa värdar:

- `youtube.com`
- `www.youtube.com`
- `m.youtube.com`
- `music.youtube.com`
- `youtu.be`

Om din enhet frågar vilken app som ska öppna en länk som stöds, välj `NouTube`.

## Hur Det Fungerar

NouTube wrappar webbapparna snarare än att bygga om YouTube från grunden. I praktiken betyder det:

- Du behåller den officiella webbplatsens flöde och layout
- Appen lägger till annonsblockering och native uppspelningskrokar
- Bakgrundsuppspelning och enhetsintegration fungerar bättre än att använda webbplatsen i en vanlig webbläsare

## Fler Länkar

För releaser, ärendehantering och projektuppdateringar, använd GitHub-repot:

- [nonbili/NouTube](https://github.com/nonbili/NouTube)

Fortsätt med [Installera](/sv/noutube/install/) för nedladdningar och paketlänkar.
