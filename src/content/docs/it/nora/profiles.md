---
title: Profili e account
description: Usa più account sullo stesso sito con i profili di Nora, tieni separate le sessioni dei siti e naviga senza accedere.
sidebar:
  order: 3.6
---
Ogni profilo ha i propri cookie e dati dei siti. Accedi a un account in un profilo e a un altro account in un secondo profilo, ed entrambi resteranno connessi. Puoi anche tenere un profilo senza alcun accesso.

## Aggiungi un profilo

Apri **Impostazioni → Profili e Sessioni** e tocca **+**. Assegna al profilo un nome e un colore, così potrai distinguerne le schede.

Il menu **⋮** accanto a ogni profilo contiene queste azioni:

- **Modifica:** Cambia il nome o il colore.
- **Esporta i cookie del profilo:** Salva i cookie del profilo in un file. Il file può contenere sessioni di accesso, quindi non condividerlo.
- **Cancella dati:** Esci da tutti gli account in questo profilo e chiudi le sue schede.
- **Cancella:** Rimuovi il profilo, i suoi dati e le sue schede. Il profilo Default non può essere eliminato.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Profili e Sessioni</h2>
    <p class="screenshot-card__body">
      I tuoi profili, con le impostazioni delle sessioni sotto.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="Impostazioni Profili e Sessioni di Nora con quattro profili, Un profilo per sito e Nascondi richieste di accesso" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Scegli un profilo</h2>
    <p class="screenshot-card__body">
      Scegli un profilo nella parte alta di una nuova scheda, poi apri un sito.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="Pagina nuova scheda di Nora con i profili Auto, Default, Work e Personal sopra l'elenco dei siti" />
    </div>
  </figure>
</div>

## Scegli il profilo di una scheda

- **Nuova scheda:** Scegli un profilo nella parte alta della pagina prima di aprire un sito.
- **Scheda già aperta:** Scegli **Riapri nel profilo** dal menu **⋮**. Su desktop, l'opzione si trova nel menu della scheda.
- **Link in una pagina:** Tieni premuto il link e scegli **Apri nel profilo**.

I link che apri da una scheda restano nel profilo di quella scheda.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Riapri nel profilo</h2>
    <p class="screenshot-card__body">
      Passa a un altro account per la pagina corrente.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="Finestra Riapri scheda nel profilo di Nora, con Default selezionato per una pagina di Bluesky" />
    </div>
  </figure>
</div>

## Separa automaticamente ogni sito

Attiva **Un profilo per sito** in **Impostazioni → Profili e Sessioni** per dare a ogni sito una sessione propria senza dover creare i profili. L'opzione è disattivata per impostazione predefinita.

Le nuove schede useranno quindi **Auto**. Un link aperto da un sito resta nella sessione di quel sito, anche se porta a un altro sito. Puoi comunque scegliere uno dei tuoi profili per qualsiasi scheda.

Tocca **Gestisci i profili automatici** per vedere queste sessioni ed eliminare quelle che non ti servono più. Se ne elimini una, esci dal tuo account su quel sito.

## Naviga senza accedere

Attiva **Nascondi richieste di accesso** in **Impostazioni → Profili e Sessioni**. Nora aggiunge un profilo anonimo che nasconde gli inviti ad accedere e ad aprire nell'app su Facebook, Instagram, Threads, Tumblr e X. Gli altri profili non cambiano.

In questo profilo Instagram si apre come sito desktop, così puoi continuare a scorrere i post di un account pubblico e riprodurli. Se un sito non funziona bene in questo modo, disattiva **Nascondi richieste di accesso su questo sito** nel suo menu **⋮**.

Per trovare post pubblici, apri **⋮ → Strumenti → Cerca** e usa **Cerca post pubblici**. La ricerca avviene in un social network alla volta tramite DuckDuckGo.

Questa modalità nasconde gli inviti. Non nasconde il tuo indirizzo IP e non sblocca gli account privati.

## Accedi con un cookie

Alcuni siti non permettono di accedere all'interno di un'app. In questo caso, copia la sessione da un browser desktop:

1. Su un computer, accedi al sito. Poi copia l'intestazione `Cookie` della richiesta della pagina dagli strumenti per sviluppatori del browser, oppure esporta un file `cookies.txt` con un'estensione del browser.
2. In Nora, apri lo stesso sito in una scheda.
3. Apri **⋮ → Strumenti → Dati sito** e tocca **Inietta cookie**.
4. Scegli un profilo, poi incolla l'intestazione o importa il file.

Chiunque abbia questi cookie può usare il tuo account. Non condividerli ed elimina le copie quando hai finito.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Dati sito</h2>
    <p class="screenshot-card__body">
      Esporta, inietta o cancella i cookie del sito aperto.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="Strumenti Dati sito di Nora con i pulsanti Esporta il file cookies.txt, Inietta cookie e Cancella dati del sito" />
    </div>
  </figure>
</div>
