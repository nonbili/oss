---
title: "NouTube 0.7.12 rende riordinabili i controlli di riproduzione su Android"
description: "Posiziona i controlli di riproduzione dove preferisci su Android, conserva la copertina nei download Opus e scegli tra 26 lingue dell'app."
date: 2026-12-06
product: noutube
---

In NouTube 0.7.12 puoi mettere **Velocità di riproduzione** e **Qualità video** all'inizio della barra degli strumenti su Android, così da averli subito a portata di mano mentre guardi un video. L'aggiornamento aggiunge inoltre la copertina ai download Opus su Android e porta NouTube a 26 lingue.

## Metti i controlli di riproduzione a portata di mano

Su Android, apri **Impostazioni → Aspetto → Pulsanti della barra degli strumenti**. Trascina **Velocità di riproduzione** e **Qualità video** in cima all'elenco per mostrarli per primi nella barra degli strumenti mentre guardi un video. Anche **Timer di spegnimento**, **Coda** e **Script appuntati** possono essere riordinati dallo stesso elenco.

Scorri lateralmente sulla barra degli strumenti per raggiungere altri pulsanti. Un bordo sfumato indica quando ci sono altri elementi da scorrere. Per impostazione predefinita, i controlli di riproduzione si trovano alla fine, così i pulsanti di navigazione restano al loro posto quando i controlli di riproduzione compaiono e scompaiono.

![Impostazioni Aspetto di Android con Velocità di riproduzione e Qualità video abilitati nelle prime due righe sotto Pulsanti della barra degli strumenti, con le maniglie di trascinamento a destra](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "Trascina Velocità di riproduzione e Qualità video in cima a Pulsanti della barra degli strumenti.")
![Pagina di riproduzione di NouTube con Big Buck Bunny in verticale, velocità 1x e qualità Auto per prime nella barra degli strumenti e una sfumatura finale sui pulsanti scorrevoli](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "Velocità e qualità compaiono per prime nella barra degli strumenti della pagina di riproduzione, con un bordo sfumato che indica altri pulsanti da scorrere.")

## Conserva la copertina nei download Opus

Quando scarichi audio in formato Opus su Android, NouTube incorpora i metadati della traccia e la miniatura del video nel file `.opus`. Un lettore audio compatibile può mostrare titolo e copertina quando apri il file.

![Lettore audio VLC che mostra il file Opus di Big Buck Bunny scaricato localmente con la miniatura incorporata, il titolo della traccia e l'artista Blender](/blog/noutube-0-7-12/android-opus-cover-art.webp "Aprendo il file .opus scaricato in VLC vengono mostrati la copertina incorporata e i metadati della traccia.")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Filtra i post della community per canale

Se hai già bloccato un canale, NouTube ora nasconde dal tuo feed di YouTube anche i suoi post della community e i sondaggi, oltre ai suoi video. I canali già presenti nel tuo elenco vengono applicati automaticamente. Per aggiungere un altro canale, apri **Impostazioni → Elenco di blocco → Canali** e inserisci il nome, l'handle o l'URL del canale.

## Scegli tra 26 lingue

NouTube supporta ora arabo, olandese, estone, greco, ungherese, coreano, lettone, svedese e thailandese. Scegli la lingua dell'app in **Impostazioni → Aspetto → Lingua**. Questo aggiornamento completa anche le traduzioni mancanti per le lingue esistenti.

Puoi contribuire a migliorare le traduzioni su [Weblate](https://hosted.weblate.org/projects/noutube).

## Altre correzioni

- **Nascondi il pulsante Chiedi a Gemini** ora lascia visibili i pulsanti Mi piace e Non mi piace di YouTube.
- Su Android, il player di YouTube gestisce direttamente lo scorrimento verso lo schermo intero, riducendo i conflitti tra gesti.
- Il testo è di nuovo visibile quando digiti nelle finestre di dialogo dei cookie e del timer di spegnimento.
- **Salva in Foto** non va più in crash su iOS, e la barra degli strumenti di NouTube non si sovrappone ai controlli della finestra su iPad.

[Installa o aggiorna NouTube](/it/noutube/install/) o [vedi v0.7.12 su GitHub](https://github.com/nonbili/NouTube/releases/tag/v0.7.12).
