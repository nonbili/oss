---
title: Sincronizzazione e backup
description: Cosa sincronizza NouTube tra i dispositivi, cosa resta sul tuo dispositivo e come eseguire il backup delle impostazioni e ripristinarle.
sidebar:
  order: 8.5
---
Salva gratuitamente un file di backup oppure usa il piano a pagamento facoltativo di NouTube per sincronizzare i tuoi dispositivi. Nessuna delle due opzioni include i tuoi accessi, quindi su un nuovo dispositivo dovrai accedere di nuovo ai tuoi account.

## Cosa è incluso

Un backup è formato da due file, uno per la libreria e uno per le impostazioni.

| | Backup | Sincronizzazione |
| --- | --- | --- |
| Libreria e cartelle | File della libreria | Sì |
| Impostazioni | File delle impostazioni | Sì |
| Stili e script personalizzati | File delle impostazioni | Sì |
| Lista di blocco | File delle impostazioni | No |
| Cronologia visualizzazioni | No | No |
| Coda | No | No |
| File scaricati e cartella dei download | No | No |
| Nome utente e password del proxy | No | No |

I canali in **Feed** provengono dalla libreria, quindi si spostano con lei.

## Crea un backup

**Impostazioni → Importa ed esporta**:

- **Esporta i preferiti in un file CSV** salva la libreria con le sue cartelle.
- **Esporta impostazioni** salva impostazioni, lista di blocco, stili e script in un file JSON.

![Pagina di importazione ed esportazione di NouTube con tre opzioni per importare e due per esportare](/screenshots/noutube/sync-and-backup/import-export.webp "Esporta entrambi i file per salvare libreria e impostazioni.")

## Ripristina un backup

Nella stessa pagina, usa l'opzione adatta al file:

- **Importa un elenco di link** accetta il file CSV. Gli elementi vengono **aggiunti** alla libreria.
- **Importa impostazioni** accetta il file JSON. Impostazioni, lista di blocco, stili e script attuali vengono **sostituiti**.

NouTube ti avvisa se il file contiene script personalizzati attivi. Importa solo file di cui ti fidi.

Per importare iscrizioni e playlist da un account Google, vedi [Trasferisci le tue iscrizioni di YouTube](/it/noutube/library/#trasferisci-le-tue-iscrizioni-di-youtube).

## Sincronizza i tuoi dispositivi

Apri **Impostazioni → Sincronizzazione** e accedi a un account NouTube. **Piano attuale** mostra se il tuo piano include la sincronizzazione. Poi accedi allo stesso account sugli altri dispositivi. Tocca **Login NouTube** per accedere. Si tratta di un account NouTube, non del tuo account Google.

Le modifiche di tutti i tuoi dispositivi vengono unite. Se due dispositivi modificano la stessa cosa, NouTube mantiene la modifica già sincronizzata e salva una copia della versione di questo dispositivo. Puoi ripristinare quella copia dalla pagina **Sincronizzazione**.

## Passa a un altro account di sincronizzazione

Se questo dispositivo contiene dati di un altro account NouTube, la sincronizzazione resta in pausa finché non scegli:

- **Usa i dati di questo account:** Sostituisci ciò che si trova su questo dispositivo.
- **Unisci questo dispositivo nell'account:** Aggiungi all'account ciò che si trova solo su questo dispositivo.

Qualunque opzione tu scelga, NouTube conserva prima un backup di questo dispositivo. Per salvarlo come file, tocca **Esporta i dati precedenti al cambio**.

Per sapere come NouTube gestisce i tuoi dati, leggi l'[informativa sulla privacy](https://inks.page/p/privacy).
