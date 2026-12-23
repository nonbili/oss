---
title: Feed
description: Segui account di diversi social network in un'unica timeline cronologica con il lettore di feed integrato in Nora.
sidebar:
  order: 3.5
---
Feed raccoglie i nuovi post degli account che scegli, da otto social network, e mostra per primi i più recenti. Molti si possono seguire senza accedere.

Feed funziona su Android, iOS e desktop. Aprilo dalla pagina nuova scheda o dal menu **⋮** di Nora.

![Il Feed di Nora con i post di account Bluesky e Mastodon in un'unica timeline](/screenshots/nora/feed/timeline.webp "I post di tutte le fonti insieme. Un punto indica quelli che non hai ancora visto.")

## Cosa puoi seguire

In Nora, ogni account o community che segui si chiama **fonte**.

| Social network | Fonti |
| --- | --- |
| Bluesky, Instagram, Threads, TikTok, X | Profili |
| Mastodon | Profili su qualsiasi server |
| Reddit | Subreddit e profili utente |
| Facebook | Pagine, profili e gruppi |

La maggior parte dei profili Facebook, e tutti i gruppi, mostrano i post solo a chi ha effettuato l'accesso. Vedi [Usa i tuoi accessi](#usa-i-tuoi-accessi).

## Aggiungi fonti

**Da una pagina:** Apri un profilo o una community in una scheda, poi scegli **Monitora @…** dal menu **⋮**. Su desktop, **Monitora @…** si trova nel menu della scheda. Scegli di nuovo la voce per smettere di monitorare.

**Da link:** In Feed, tocca il nome della timeline in alto e scegli **Aggiungi fonti**. Incolla un link a un profilo per riga: Nora ti mostra quali riconosce prima che tu li aggiunga.

**Da un file:** Apri **Gestisci fonti** dallo stesso menu, poi scegli **⋮ → Importa fonti…**. Puoi importare un file OPML o un file `.txt` con un link a un profilo per riga. Le cartelle OPML diventano timeline. Vengono importati solo i link ai social network elencati sopra, quindi gli altri feed RSS vengono ignorati.

![Il menu a tre puntini di Nora su un profilo Bluesky, con la voce Monitora @bsky.app disattivata](/screenshots/nora/feed/watch-menu.webp "Monitora il profilo aperto nella scheda corrente.")
![Finestra Aggiungi fonti con tre link incollati, riconosciuti come fonti Bluesky, Mastodon e Reddit](/screenshots/nora/feed/add-sources.webp "Incolla più link a profili in una volta sola.")

## Organizza le fonti in timeline

Usa le timeline per tenere separati amici, notizie e hobby. Tocca il nome della timeline nella parte alta di Feed per passare dall'una all'altra, oppure scegli **Nuova timeline** per crearne una.

Una fonte appartiene a una sola timeline alla volta. Se la aggiungi a un'altra timeline, viene spostata lì. **Tutte le fonti** mostra sempre tutto.

In **Impostazioni della timeline** puoi cambiare il nome, l'emoji, le fonti, le notifiche e la frequenza di controllo di una timeline. Se elimini una timeline, le sue fonti restano in **Tutte le fonti**.

Per aprire una timeline direttamente dalla pagina nuova scheda, passa a quella timeline e scegli **Aggiungi alla pagina nuova scheda** dal menu della timeline.

![Il menu delle timeline di Feed, con Tutte le fonti, Design, Tech e Visuals sopra le azioni per fonti e impostazioni](/screenshots/nora/feed/timeline-menu.webp "Cambia timeline, aggiungi fonti o apri le impostazioni.")
![Impostazioni della timeline Design, con notifiche attive, controllo ogni 30 minuti e tre fonti selezionate](/screenshots/nora/feed/timeline-settings.webp "Seleziona le fonti da includere nella timeline.")

## Leggi i post e sfoglia foto e video

- **Apri l'originale:** Tocca un post per aprirlo sul suo sito, dove puoi leggere le risposte o interagire.
- **Concentrati su una fonte:** Tocca il nome o l'avatar di un autore, oppure scegli una fonte dalla riga in alto.
- **Vedi solo foto e video:** Tocca il pulsante della griglia per mostrare solo i post con foto o video. Ogni timeline ricorda questa scelta.
- **Salva foto e video:** Apri una foto o un video a schermo intero per salvarlo, oppure scegli **Salva contenuti multimediali** dal menu **⋮** del post.
- **Zoom:** Pizzica lo schermo sui dispositivi mobili, oppure tieni premuto `Ctrl`/`Cmd` e scorri su desktop.

![Feed con post di foto e video in una griglia a tre colonne](/screenshots/nora/feed/media-grid.webp "La griglia mostra solo i post con foto o video.")
![Feed filtrato su una fonte Bluesky, con ultimo controllo, post più recente, intervallo di controllo, account e stato delle notifiche](/screenshots/nora/feed/source-details.webp "Tocca la freccia accanto al nome utente per vedere quando è avvenuto l'ultimo controllo.")

## Scegli quando Nora controlla le fonti e invia notifiche

Per impostazione predefinita, Nora controlla ogni fonte una volta all'ora. Con **Controlla ogni** puoi scegliere da ogni 15 minuti a una volta al giorno.

Le notifiche sono disattivate per impostazione predefinita. Attivale con **Avvisami dei nuovi post**.

Puoi configurare entrambe le opzioni a tre livelli, e prevale quello più specifico:

1. **Una fonte:** Selezionala in Feed, poi apri il suo menu **⋮**.
2. **Una timeline:** Apri **Impostazioni della timeline**.
3. **Tutto:** Apri **Impostazioni globali del feed**.

Su Android e iOS è il sistema a decidere quando eseguire i controlli in background, quindi post e notifiche possono arrivare in ritardo. Le fonti TikTok vengono controllate solo mentre Nora è aperta. Su desktop, Nora continua a controllare finché è in esecuzione, anche se ridotta a icona.

## Usa i tuoi accessi

**Usa i miei accessi** in **Impostazioni globali del feed** è attivo per impostazione predefinita. Se hai effettuato l'accesso a X, Instagram, Reddit o Facebook in un [profilo di Nora](/it/nora/profiles/), Feed usa quell'account per controllare le fonti dello stesso social network. In questo modo gli aggiornamenti sono più affidabili, ma il sito può vedere quali account segui.

Se hai più di un profilo, puoi scegliere quale usare per ogni social network. Disattiva **Usa i miei accessi** per controllare tutto senza un account. Il profilo anonimo non viene mai usato.

![Impostazioni globali del feed, con intervallo di controllo, post conservati per fonte, opzione Usa i miei accessi e scelta dell'account per ogni social network](/screenshots/nora/feed/feed-settings.webp "I valori predefiniti per tutte le fonti e l'account da usare per ogni social network.")

## Se una fonte non si aggiorna più

Seleziona la fonte in Feed e tocca la freccia accanto al nome utente per vedere l'ultimo controllo e gli eventuali errori.

- **Il sito ti ha chiesto di accedere:** Accedi al sito in un qualsiasi profilo di Nora e tieni attivo **Usa i miei accessi**.
- **Il sito ha chiesto di rallentare:** Nora riprova dopo un'ora. Un intervallo più lungo in **Controlla ogni** rende il problema meno probabile.
- **Instagram continua a non funzionare:** Imposta **Leggi Instagram da imginn** su **Quando Instagram non funziona** o **Per primo, poi Instagram**. Funziona solo mentre Nora è aperta, e imginn potrebbe chiederti di confermare che non sei un robot.
- **X continua a non funzionare:** Imposta **Leggi X da Nitter** su **Quando X non funziona** o **Per primo, poi X**, poi aggiungi almeno un'istanza di Nitter.

Entrambe le alternative sono disattivate per impostazione predefinita e si trovano in **Impostazioni globali del feed**. Sono gestite da terze parti, che possono vedere i profili richiesti da Nora.

## Gestisci le fonti e fanne il backup

**Gestisci fonti** elenca tutto ciò che segui. Puoi cercare, filtrare per social network, ordinare l'elenco o rimuovere una fonte. Rimuovendo una fonte, rimuovi da Feed anche i suoi post.

Per trasferire le tue fonti altrove:

- **OPML:** Scegli **⋮ → Esporta fonti…** in **Gestisci fonti**. Le timeline diventano cartelle.
- **Backup delle impostazioni:** Fonti e timeline sono incluse quando esporti da **Impostazioni → Backup**.
- **Sincronizzazione:** Se attivi la sincronizzazione facoltativa di Nora, fonti e timeline vengono sincronizzate tra i dispositivi. Le scelte sulle notifiche restano su ciascun dispositivo.

![Schermata Gestisci fonti con otto fonti, ricerca, ordinamento e filtri per social network](/screenshots/nora/feed/manage-sources.webp "Ogni riga mostra il post più recente e l'ultimo controllo riuscito.")

## Spazio e altre impostazioni

Queste opzioni si trovano in **Impostazioni globali del feed**:

- **Post conservati per fonte:** 100 per impostazione predefinita, fino a un massimo di 1000. I post più vecchi vengono rimossi.
- **Spazio per contenuti multimediali:** Fino a 1 GB per impostazione predefinita. Vengono rimossi per primi foto e video dei post più vecchi, oppure puoi scegliere **Cancella contenuti multimediali** per rimuovere tutto.
- **Scarica contenuti multimediali solo tramite Wi-Fi:** Attivo per impostazione predefinita. Con i dati mobili, foto e video vengono caricati quando li guardi anziché in anticipo.
- **Includi i Reels di Instagram:** Disattiva questa opzione per mantenere foto e caroselli ma nascondere i Reels.
- **Mostra Feed nella pagina nuova scheda:** Disattiva questa opzione per nascondere la scorciatoia.

## Disattiva Feed

Disattiva **Feed** in **Impostazioni → Preferenze**. Nora smette di controllare le tue fonti e chiude le eventuali schede di Feed aperte. Le fonti vengono conservate per quando lo riattiverai.
