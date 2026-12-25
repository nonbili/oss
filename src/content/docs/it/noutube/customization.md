---
title: Stili e script personalizzati
description: Aggiungi CSS e JavaScript personalizzati a YouTube e YouTube Music in NouTube.
sidebar:
  order: 8
---
NouTube ha interruttori per nascondere gli Shorts, i commenti e altre parti di YouTube. Li trovi in [Riproduzione e visione senza distrazioni](/it/noutube/playback/). Per tutto il resto, puoi aggiungere CSS e JavaScript personalizzati in **Impostazioni → Stili e script utente**.

## Aggiungi uno stile

1. Tocca **Aggiungi stile** e inserisci un nome.
2. Scrivi il tuo CSS oppure tocca il pulsante della cartella per caricare un file.
3. Tocca **Salva**.

Per esempio, questo codice rende grigie le miniature dei video:

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

Gli stili si applicano sia a YouTube sia a YouTube Music. YouTube usa pagine diverse su telefoni e computer, quindi uno stile scritto per gli uni potrebbe non funzionare sugli altri.

## Aggiungi uno script

1. Tocca **Aggiungi script** e inserisci un nome.
2. Scrivi il tuo JavaScript oppure tocca il pulsante della cartella per caricare un file.
3. Tocca **Esegui** per provarlo nella pagina corrente, poi tocca **Salva**.

Per esempio, questo codice torna all'inizio della pagina:

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

Ogni script ha due opzioni:

- **Fissa alla barra degli strumenti:** Aggiunge un pulsante alla barra degli strumenti, così puoi eseguire lo script quando ti serve. Se fissi più script, il pulsante apre un elenco.
- **Esegui all’avvio del documento:** Esegue lo script prima che la pagina venga costruita. Usala per gli script che devono modificare qualcosa prima del caricamento di YouTube. Non è ancora disponibile su desktop.

Gli script attivi vengono eseguiti anche a ogni caricamento di una pagina, compresi quelli fissati. Quando passi da un video all'altro di solito non viene caricata una nuova pagina, quindi lo script non viene eseguito di nuovo.

![Editor degli stili personalizzati di NouTube con uno stile chiamato Gray thumbnails](/screenshots/noutube/customization/style-editor.webp "A uno stile bastano un nome e un po' di CSS.")
![Editor degli script personalizzati di NouTube con uno script chiamato Back to top fissato alla barra degli strumenti](/screenshots/noutube/customization/script-editor.webp "Prova uno script con Esegui prima di salvarlo.")

## Importa uno userscript

Quando carichi un file userscript, NouTube ne legge il nome e il momento in cui deve essere eseguito. Ignora le regole `@match`, quindi lo script viene eseguito sia su YouTube sia su YouTube Music. Non fornisce le funzioni `GM_` richieste da alcuni userscript, che quindi potrebbero non funzionare.

Uno script può leggere e modificare tutto su YouTube, compreso il tuo account se hai effettuato l'accesso. Aggiungi solo script di cui ti fidi.

## Esegui il backup di stili e script

**Esporta impostazioni** in **Impostazioni → Importa ed esporta** salva stili e script insieme alle impostazioni. Vedi [Sincronizzazione e backup](/it/noutube/sync-and-backup/).

## Se qualcosa smette di funzionare

YouTube cambia spesso, e quando succede uno stile o uno script può smettere di funzionare. Usa gli interruttori in **Stili e script utente** per disattivarli uno alla volta e trovare la causa. Le regole brevi sono le più facili da correggere.
