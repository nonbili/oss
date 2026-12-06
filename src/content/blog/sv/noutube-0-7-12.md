---
title: "NouTube 0.7.12 gör uppspelningskontrollerna på Android omordningsbara"
description: "Placera uppspelningskontroller där du vill ha dem på Android, behåll omslagsbild i Opus-nedladdningar och välj bland 26 appspråk."
date: 2026-12-06
product: noutube
---

I NouTube 0.7.12 kan du placera **Uppspelningshastighet** och **Videokvalitet** längst fram i verktygsfältet på Android så att de alltid är inom räckhåll när du tittar. Uppdateringen lägger också till omslagsbilder i Opus-nedladdningar på Android och utökar NouTube till 26 språk.

## Placera uppspelningskontrollerna inom räckhåll

På Android öppnar du **Inställningar → Utseende → Knappar i verktygsfältet**. Dra **Uppspelningshastighet** och **Videokvalitet** högst upp i listan så att de visas först i verktygsfältet medan du tittar på en video. **Insomningstimer**, **Kö** och **Fästa skript** kan ordnas om från samma lista.

Svep i sidled på verktygsfältet för att nå fler knappar. En tonad kant visar när det finns fler knappar att skrolla till. Som standard ligger uppspelningskontrollerna i slutet så att dina navigeringsknappar står kvar på samma plats när uppspelningskontroller visas och döljs.

![Android-inställningar för Utseende med Uppspelningshastighet och Videokvalitet aktiverade på de två första raderna under Knappar i verktygsfältet, med draghandtag till höger](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "Dra Uppspelningshastighet och Videokvalitet högst upp under Knappar i verktygsfältet.")
![NouTubes visningssida som spelar Big Buck Bunny i stående läge, med 1x hastighet och automatisk kvalitet först i verktygsfältet och en tonad kant över de skrollbara knapparna](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "Hastighet och kvalitet visas först i visningssidans verktygsfält, med en tonad kant som visar att det finns fler knappar att skrolla till.")

## Behåll omslagsbild i Opus-nedladdningar

När du laddar ned ljud i Opus-format på Android bäddar NouTube in spårmetadata och videons miniatyrbild i `.opus`-filen. En kompatibel ljudspelare kan visa titel och omslagsbild när du öppnar filen.

![VLC-ljudspelaren som visar den lokalt nedladdade Big Buck Bunny Opus-filen med inbäddad miniatyrbild, spårtitel och artisttaggen Blender](/blog/noutube-0-7-12/android-opus-cover-art.webp "När du öppnar den nedladdade .opus-filen i VLC visas den inbäddade omslagsbilden och spårmetadata.")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Filtrera community-inlägg per kanal

Om du redan blockerar en kanal döljer NouTube nu även kanalens community-inlägg och omröstningar från ditt YouTube-flöde, utöver dess videor. Dina befintliga kanalposter gäller automatiskt. För att lägga till en ny kanal öppnar du **Inställningar → Blockeringslista → Kanaler** och anger kanalens namn, användarnamn eller URL.

## Välj bland 26 språk

NouTube har nu stöd för arabiska, nederländska, estniska, grekiska, ungerska, koreanska, lettiska, svenska och thailändska. Välj appspråk i **Inställningar → Utseende → Språk**. Den här uppdateringen fyller även i saknade översättningar för befintliga språk.

Du kan hjälpa till att förbättra översättningarna på [Weblate](https://hosted.weblate.org/projects/noutube).

## Övriga korrigeringar

- **Dölj Fråga Gemini-knappen** låter nu YouTubes Gilla- och Ogilla-knappar vara synliga.
- På Android hanterar YouTubes spelare svepet till helskärm direkt, vilket minskar gestkonflikter.
- Text är synlig igen när du skriver i dialogrutorna för cookies och insomningstimer.
- **Spara i Bilder** kraschar inte längre på iOS, och NouTubes verktygsfält hålls fritt från fönsterkontrollerna på iPad.

[Installera eller uppdatera NouTube](/sv/noutube/install/) eller [se v0.7.12 på GitHub](https://github.com/nonbili/NouTube/releases/tag/v0.7.12).
