---
title: Stili e script personalizzati
description: Nascondi parti dei social network e aggiungi CSS e JavaScript personalizzati in Nora.
sidebar:
  order: 8
---
Nora ha interruttori per nascondere le distrazioni più comuni. Puoi anche aggiungere CSS e JavaScript personalizzati a qualsiasi sito.

## Usa le opzioni integrate

Apri **Impostazioni → Servizi**. Le opzioni di ogni sito si trovano sotto il suo nome:

- **Facebook:** Nascondi il feed.
- **Reddit:** Nascondi i post di giochi o apri la vecchia versione di Reddit su Android e iOS.
- **X:** Nascondi le schede della timeline iniziale, Grok, i suggerimenti o i contatori delle interazioni. Puoi anche partire da **Seguiti** e vedere prima i risultati di ricerca più recenti.

Quando installi Nora, è attiva solo l'opzione **Nascondi barra navigazione inferiore di X durante scorrimento**. Qui puoi anche disattivare un sito per rimuoverlo dalla pagina nuova scheda.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Servizi</h2>
    <p class="screenshot-card__body">
      Le opzioni di ogni sito. X è quello che ne ha di più.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/services.webp" width="1080" height="2220" alt="Impostazioni Servizi di Nora con gli interruttori per X, tra cui Nascondi interfaccia di Grok su X e Nascondi contatori delle interazioni di X" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Stili Utente e Script</h2>
    <p class="screenshot-card__body">
      Attiva o disattiva i tuoi stili e script.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/styles.webp" width="1080" height="2220" alt="Pagina Stili Utente e Script di Nora con esempi di stili e script personalizzati, ognuno con il proprio interruttore" />
    </div>
  </figure>
</div>

## Aggiungi uno stile

1. Apri **Impostazioni → Stili Utente e Script** e tocca **Aggiungi stile**.
2. Inserisci un nome e indica i siti a cui si applica in **Glob di Host**.
3. Scrivi il tuo CSS oppure scegli **Importa CSS** per caricare un file.
4. Tocca **Anteprima** per provarlo nella scheda corrente, poi salva.

Per esempio, questo codice nasconde le immagini nei post su X:

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Modifica stile personalizzato</h2>
    <p class="screenshot-card__body">
      Scegli i siti, escludi alcune pagine e guarda l'anteprima del risultato.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/style-editor.webp" width="1080" height="2220" alt="Editor degli stili personalizzati di Nora con i campi per nome, glob di host, percorsi esclusi e CSS" />
    </div>
  </figure>
</div>

## Scegli dove si applica

Separa più voci con una virgola.

| **Glob di Host** | Corrisponde a |
| --- | --- |
| `reddit.com` | `reddit.com`. Gli stili si applicano anche a `www.reddit.com`, gli script no. |
| `*.reddit.com` | Tutti i sottodomini, come `www.reddit.com` e `old.reddit.com` |

Per escludere alcune pagine di quei siti, usa **Escludi percorsi**. Nora confronta ogni voce con l'intero percorso e l'intera query dell'indirizzo, e `*` corrisponde a qualsiasi cosa:

| **Escludi percorsi** | Esclude |
| --- | --- |
| `/groups/*` | Tutte le pagine sotto `/groups/` |
| `*search_results*` | Qualsiasi pagina con `search_results` nel percorso o nella query |

## Aggiungi uno script

Tocca **Aggiungi script** nella stessa pagina. Lo script viene eseguito una volta a ogni caricamento di una pagina corrispondente. Tocca **Esegui** per provarlo nella scheda corrente.

**Aggiungi alla barra degli strumenti** aggiunge un pulsante per lo script alla barra degli strumenti sui siti corrispondenti, così puoi eseguirlo quando ti serve.

Puoi anche importare un file userscript. Nora ne legge il nome, i siti indicati in `@match` e `@include` e le esclusioni. Di `@match` usa solo la parte relativa al sito, non il percorso. Non fornisce le funzioni `GM_` richieste da alcuni userscript, che quindi potrebbero non funzionare.

Se uno script resta in esecuzione mentre ti sposti all'interno di un sito, può chiamare `noraUserScript.isExcluded()` per verificare se deve fermarsi nella pagina corrente.

Uno script può leggere e modificare tutto sui siti a cui si applica, compreso il tuo account. Aggiungi solo script di cui ti fidi.

## Se qualcosa smette di funzionare

I siti cambiano spesso, e quando succede uno stile o uno script può smettere di funzionare. Disattiva stili e script uno alla volta per trovare la causa. Le regole brevi per un solo sito sono le più facili da correggere.
