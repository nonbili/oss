---
title: "Nora 0.9.9 porta le schede a portata di pollice su Android"
description: "Cambia scheda dalla parte inferiore dello schermo, escludi pagine specifiche da stili e script personalizzati e cerca su Xueqiu da una nuova scheda."
date: 2026-12-17
product: nora
---

Tocca il contatore delle schede su un telefono Android e le tue schede appariranno dal basso dello schermo. Nora apre l’elenco sulla scheda corrente, con **+** e **Chiudi tutto** sempre visibili mentre scorri. Tocca una scheda per passare a quella, oppure scorri verso il basso dalla parte superiore dell’elenco per chiuderlo.

![Selettore delle schede di Nora su Android con Wikipedia, GitHub e la scheda selezionata di Nonbili OSS in un pannello nella parte inferiore dello schermo](/blog/nora-0-9-9/tab-switcher.webp "La scheda corrente è evidenziata nell’elenco.")

Vuoi a portata di mano anche i collegamenti della nuova scheda? Attiva **Modalità a una mano** in **Impostazioni → Aspetto → Barra degli strumenti**. Questa impostazione si trovava in precedenza nel selettore delle schede. Ora sposta i collegamenti verso il basso senza limitare l’altezza dell’elenco delle schede.

## Escludi pagine specifiche da stili e script personalizzati

Uno stile personalizzato che rende gli articoli più facili da leggere potrebbe anche comprimere le pagine dei gruppi e i risultati di ricerca in una colonna stretta. Ora puoi lasciare intatte quelle pagine.

Apri lo stile in **Impostazioni → Stili e script utente** e inserisci `/groups/*, *search_results*` in **Percorsi esclusi**. Nora confronta ogni modello separato da virgole con il percorso e la stringa di query della pagina. Il carattere `*` corrisponde a qualsiasi testo.

- `/groups/*` esclude ogni pagina sotto `/groups/`, come `/groups/42/`.
- `*search_results*` esclude qualsiasi pagina che contenga `search_results` in un punto qualsiasi del percorso o della query, come `/browse?view=search_results`.

![Editor degli stili personalizzati di Nora con example.com in Pattern host e /groups/\*, \*search_results\* in Percorsi esclusi](/blog/nora-0-9-9/exclude-paths.webp "Separa più eccezioni con una virgola.")

Nora rimuove lo stile quando visiti una pagina esclusa e lo riapplica quando la lasci, anche se il sito cambia pagina senza ricaricare.

Gli script personalizzati hanno lo stesso campo **Percorsi esclusi**. Nora non avvia uno script su una pagina esclusa. Se il tuo script continua a girare mentre ti sposti da una pagina all’altra, può chiamare `noraUserScript.isExcluded()` per decidere quando mettersi in pausa.

Per gli stili, inserire `example.com` in **Pattern host** ora include anche `www.example.com`. Inoltre, **Anteprima** ti avvisa se lo stile non rimarrà attivo perché è disattivato, l’host non corrisponde o la pagina è esclusa.

## Aggiungi Xueqiu a una nuova scheda

Puoi attivare il collegamento e la ricerca separatamente. Entrambi sono disattivati per impostazione predefinita.

- In **Impostazioni → Servizi**, attiva **Xueqiu** per aggiungerlo ai collegamenti della nuova scheda.
- In **Impostazioni → Ricerca**, attiva **Xueqiu** per cercare sul sito direttamente da una nuova scheda.

## Cos’altro è cambiato

- **X** — Se il blocco degli annunci è attivo, Nora ora filtra gli annunci sia nella nuova sia nella precedente versione del client web di X.
- **Android** — Nelle pagine con molte immagini, una pressione prolungata poteva salvare quella sbagliata. Nora ora salva l’immagine che hai toccato.
- **iPadOS** — La barra degli strumenti ora si allinea con i controlli della finestra senza sovrapporsi a essi.
- **Lingue** — Giapponese, olandese, thailandese e persiano portano Nora a 26 lingue. Questa versione corregge anche le traduzioni esistenti e completa quelle mancanti. Scegli una lingua in **Impostazioni → Aspetto → Lingua** oppure [aiuta a tradurre Nora su Weblate](https://hosted.weblate.org/projects/nora).

[Vedi le modifiche su GitHub](https://github.com/nonbili/Nora/compare/v0.9.8...v0.9.9).

## Ottieni Nora

[Installa o aggiorna Nora](/it/nora/install/), oppure esplora la [documentazione di Nora](/it/nora/) per saperne di più.
