---
title: Privacy e blocco
description: Blocco di pubblicità e tracker, pulizia dei link, protezione dalle fughe WebRTC e impostazioni del proxy in Nora.
sidebar:
  order: 3.7
---
Per impostazione predefinita, Nora blocca pubblicità e tracker, pulisce i link e impedisce le fughe di IP tramite WebRTC. L'uso di un proxy è facoltativo.

## Blocca pubblicità e tracker

**Abilita lista di blocco** in **Impostazioni → Preferenze** blocca le richieste ai server pubblicitari e di tracciamento noti. Usa EasyList, EasyPrivacy e le liste di Brave, ed è attivo per impostazione predefinita. Tocca **Aggiorna lista di blocco** per ottenere le regole più recenti.

Se una pagina non funziona, disattiva **Blocca annunci su questo sito** nel suo menu **⋮**. Su desktop, l'opzione si trova nel menu della scheda. Il blocco resta attivo per gli altri siti.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Preferenze</h2>
    <p class="screenshot-card__body">
      Le impostazioni di lista di blocco, WebRTC e proxy si trovano in fondo alla pagina.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="Preferenze di Nora con Abilita lista di blocco e Impedisci fughe di IP tramite WebRTC attivati e Abilita proxy disattivato" />
    </div>
  </figure>
</div>

## Rimuovi il tracciamento dai link

Nora rimuove i parametri di tracciamento come `fbclid`, `igsh` e `utm_source` quando apri, condividi o copi un link. Non devi attivare nulla.

## Impedisci le fughe WebRTC

I siti possono usare WebRTC, la tecnologia alla base delle chiamate nel browser, per scoprire il tuo vero indirizzo IP anche quando usi un proxy o una VPN. **Impedisci fughe di IP tramite WebRTC** lo impedisce ed è attivo per impostazione predefinita.

La maggior parte delle chiamate continua a funzionare. Se una non si connette, disattiva l'opzione in **Impostazioni → Preferenze** e ricarica la pagina.

## Usa un proxy

Su Android e iOS, attiva **Abilita proxy** in **Impostazioni → Preferenze** e inserisci i dati di un proxy HTTP o SOCKS. Si applica ai siti che apri e a Feed. L'app desktop non ha questa impostazione.

- Il nome utente e la password restano sul tuo dispositivo. Non sono inclusi nei backup né nella sincronizzazione.
- Su Android, le altre app del dispositivo possono usare la connessione proxy finché sono impostati un nome utente e una password.
- iOS 16 supporta solo un proxy HTTP, e solo per Feed. Tutto il resto richiede iOS 17 o versioni successive.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Proxy</h2>
    <p class="screenshot-card__body">
      Inserisci un host e una porta. Nome utente e password sono facoltativi.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="Impostazioni del proxy di Nora con i tipi HTTP e SOCKS e i campi per host, porta, nome utente e password" />
    </div>
  </figure>
</div>

## Cancella i dati di un sito

Per uscire dal tuo account su un sito e rimuoverne i dati, apri il sito e scegli **⋮ → Strumenti → Dati sito → Cancella dati del sito**. L'operazione riguarda solo il profilo corrente. Per cancellare i dati di un intero profilo, vedi [Profili e account](/it/nora/profiles/).
