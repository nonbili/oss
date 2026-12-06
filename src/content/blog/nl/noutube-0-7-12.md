---
title: "NouTube 0.7.12 maakt afspeelbediening op Android opnieuw te ordenen"
description: "Zet afspeelbediening op Android op de plek die jij wilt, behoud albumhoezen in Opus-downloads en kies uit 26 app-talen."
date: 2026-12-06
product: noutube
---

In NouTube 0.7.12 kun je **Afspeelsnelheid** en **Videokwaliteit** vooraan op de Android-werkbalk zetten, zodat ze tijdens het kijken direct binnen handbereik zijn. De update voegt ook albumhoezen toe aan Opus-downloads op Android en brengt NouTube naar 26 talen.

## Zet afspeelbediening binnen handbereik

Open op Android **Instellingen → Uiterlijk → Werkbalkknoppen**. Sleep **Afspeelsnelheid** en **Videokwaliteit** naar de bovenkant van de lijst om ze als eerste op de werkbalk te zetten terwijl je een video kijkt. **Sleeptimer**, **Wachtrij** en **Vastgezette scripts** kunnen in dezelfde lijst worden herschikt.

Veeg opzij over de werkbalk om meer knoppen te bereiken. Een vervagende rand laat zien wanneer er nog meer knoppen zijn om naartoe te scrollen. Standaard staan de afspeelbedieningsknoppen aan het einde, zodat je navigatieknoppen op hun plek blijven wanneer afspeelbediening verschijnt en verdwijnt.

![Android-instellingen voor Uiterlijk met Afspeelsnelheid en Videokwaliteit ingeschakeld op de eerste twee rijen onder Werkbalkknoppen, met sleepgrepen aan de rechterkant](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "Sleep Afspeelsnelheid en Videokwaliteit naar de bovenkant van Werkbalkknoppen.")
![NouTube-weergavepagina die Big Buck Bunny in staande weergave afspeelt, met 1x-snelheid en automatische kwaliteit vooraan op de werkbalk en een vervagende rand over de scrollbare knoppen](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "Snelheid en kwaliteit staan vooraan op de werkbalk van de weergavepagina, met een vervagende rand die aangeeft dat er meer knoppen zijn om naartoe te scrollen.")

## Behoud albumhoezen in Opus-downloads

Wanneer je op Android audio in Opus-formaat downloadt, sluit NouTube de trackmetadata en de videominiatuur in het `.opus`-bestand in. Een compatibele audiospeler kan de titel en hoesafbeelding tonen wanneer je het bestand opent.

![VLC-audiospeler met het lokaal gedownloade Big Buck Bunny Opus-bestand, inclusief ingesloten miniatuurafbeelding, tracktitel en artiesttag Blender](/blog/noutube-0-7-12/android-opus-cover-art.webp "Het openen van het gedownloade .opus-bestand in VLC toont de ingesloten hoesafbeelding en trackmetadata.")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Filter communityberichten per kanaal

Als je al een kanaal blokkeert, verbergt NouTube nu naast de video's ook de communityberichten en polls van dat kanaal in je YouTube-feed. Je bestaande kanaalvermeldingen worden automatisch toegepast. Om nog een kanaal toe te voegen, open je **Instellingen → Blokkeerlijst → Kanalen** en voer je de kanaalnaam, handle of URL in.

## Kies uit 26 talen

NouTube ondersteunt nu Arabisch, Nederlands, Estisch, Grieks, Hongaars, Koreaans, Lets, Zweeds en Thais. Kies je app-taal via **Instellingen → Uiterlijk → Taal**. Deze update vult ook ontbrekende vertalingen voor bestaande talen aan.

Je kunt helpen de vertalingen te verbeteren op [Weblate](https://hosted.weblate.org/projects/noutube).

## Overige verbeteringen

- **Knop 'Ask Gemini' verbergen** laat de YouTube-knoppen Leuk en Niet leuk voortaan zichtbaar.
- Op Android verwerkt de YouTube-speler het vegen naar volledig scherm rechtstreeks, waardoor gebarenconflicten afnemen.
- Tekst is weer zichtbaar wanneer je typt in de dialoogvensters voor cookies en de sleeptimer.
- **Bewaar in Foto's** crasht niet langer op iOS, en de NouTube-werkbalk blijft op iPad vrij van de vensterbediening.

[Installeer of update NouTube](/nl/noutube/install/) of [bekijk v0.7.12 op GitHub](https://github.com/nonbili/NouTube/releases/tag/v0.7.12).
