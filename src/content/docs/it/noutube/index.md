---
title: NouTube
description: "Guarda YouTube e ascolta YouTube Music senza pubblicità. NouTube aggiunge riproduzione in background, download e una libreria che non richiede un account, su Android, iOS e desktop."
sidebar:
  order: 1
head:
  - tag: title
    content: "NouTube: App per YouTube e YouTube Music senza pubblicità | Nonbili OSS"
---
<div class="product-overview-header">
  <img class="product-overview-header__logo" src="/app-logos/noutube.png" alt="NouTube logo" />
  <p class="product-overview-header__meta">Android, iOS, desktop ed estensione</p>
</div>

NouTube è un'app per Android, iOS, desktop ed estensione browser per YouTube e YouTube Music.

Avvolge le web app mobili di YouTube e YouTube Music e aggiunge comportamenti nativi, tra cui il blocco della pubblicità, hook per il controllo della riproduzione, supporto per i download, feed RSS e gestione della libreria ottimizzata per l'offline.

## Punti salienti

- Nessuna pubblicità
- [Riproduzione in background](/it/noutube/playback/)
- Supporto video e musica in un'unica app
- Gestione della libreria e della cronologia senza effettuare l'accesso
- [Download dei video](/it/noutube/downloads/)
- Lettore di feed RSS per i canali YouTube
- Supporto per la live chat
- [CSS e JavaScript personalizzati](/it/noutube/customization/)

## Piattaforme

- **Android**: Disponibile su F-Droid e tramite rilasci diretti degli APK su GitHub.
- **iOS**: Disponibile tramite beta TestFlight.
- **Desktop**: Installer nativi per Linux, macOS e Windows.
- **Estensione browser**: Estensione Manifest V3 per Mozilla Firefox e Google Chrome.

La build desktop segue lo stesso modello di prodotto dell'app mobile, con installer nativi per schermi più grandi.

## Primo Avvio

Dopo l'installazione, una prima configurazione pratica si presenta così:

1. Apri YouTube o YouTube Music all'interno dell'app.
2. Controlla il comportamento della riproduzione, specialmente la riproduzione in background se questo è il tuo caso d'uso principale.
3. Configura la tua libreria, cronologia, feed e preferenze di download.
4. Aggiungi CSS personalizzato solo dopo aver confermato che l'esperienza predefinita funziona per te.

## Link Supportati

NouTube è configurato per gestire questi host:

- `youtube.com`
- `www.youtube.com`
- `m.youtube.com`
- `music.youtube.com`
- `youtu.be`

Se il tuo dispositivo chiede quale app debba aprire un link supportato, scegli `NouTube`.

## Come Funziona

NouTube avvolge le web app invece di ricostruire YouTube da zero. In pratica ciò significa:

- Mantieni il flusso e il layout del sito ufficiale
- L'app aggiunge il blocco della pubblicità e hook di riproduzione nativi
- La riproduzione in background e l'integrazione con il dispositivo funzionano meglio che usando il sito in un normale browser

## Altri Link

Per i rilasci, il tracciamento dei problemi e gli aggiornamenti del progetto, utilizza la repo GitHub:

- [nonbili/NouTube](https://github.com/nonbili/NouTube)

Continua con [Installa](/it/noutube/install/) per i download e i link dei pacchetti.
