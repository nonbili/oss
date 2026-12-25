---
title: Sünkroonimine ja varundus
description: Mida NouTube seadmete vahel sünkroonib, mis jääb sinu seadmesse ning kuidas seadistusi varundada ja taastada.
sidebar:
  order: 8.5
---
Salvesta varukoopia fail tasuta või kasuta seadmete sünkroonimiseks NouTube'i valikulist tasulist paketti. Kumbki ei sisalda sinu sisselogimisi, seega pead uues seadmes oma kontodele uuesti sisse logima.

## Mida see hõlmab

Varukoopia koosneb kahest failist, üks teegi ja teine seadete jaoks.

| | Varundus | Sünkroonimine |
| --- | --- | --- |
| Teek ja kaustad | Teegi fail | Jah |
| Seaded | Seadete fail | Jah |
| Kohandatud stiilid ja skriptid | Seadete fail | Jah |
| Keeluloend | Seadete fail | Ei |
| Vaatamisajalugu | Ei | Ei |
| Järjekord | Ei | Ei |
| Allalaaditud failid ja allalaadimiskaust | Ei | Ei |
| Proksiserveri kasutajanimi ja salasõna | Ei | Ei |

Kanalid jaotises **Vood** pärinevad sinu teegist, seega liiguvad need koos sellega.

## Varukoopia tegemine

**Seaded → Import ja eksport**:

- **Ekspordi järjehoidjad CSV-faili** salvestab sinu teegi koos kaustadega.
- **Ekspordi seaded** salvestab seaded, keeluloendi, stiilid ja skriptid JSON-faili.

![NouTube'i impordi ja ekspordi leht kolme impordi- ja kahe ekspordivalikuga](/screenshots/noutube/sync-and-backup/import-export.webp "Teegi ja seadete varundamiseks ekspordi mõlemad failid.")

## Varukoopia taastamine

Kasuta samal lehel failile vastavat valikut:

- **Impordi linkide loend** on CSV-faili jaoks. Selle sisu **lisatakse** sinu teeki.
- **Impordi seaded** on JSON-faili jaoks. Sinu praegused seaded, keeluloend, stiilid ja skriptid **asendatakse**.

NouTube hoiatab sind, kui failis on sisselülitatud kohandatud skripte. Impordi ainult faile, mida usaldad.

Google'i kontolt tellimuste ja esitusloendite toomiseks vaata [YouTube'i tellimuste ületoomine](/et/noutube/library/#youtubei-tellimuste-ületoomine).

## Seadmete sünkroonimine

Ava **Seaded → Sünkroonimine** ja logi sisse NouTube'i kontole. **Praegune pakett** näitab, kas sinu pakett sisaldab sünkroonimist. Seejärel logi oma teistes seadmetes sisse samale kontole. Sisselogimiseks puuduta **Login NouTube**. See on NouTube'i konto, mitte sinu Google'i konto.

Kõigi seadmete muudatused liidetakse. Kui kaks seadet muudavad sama asja, jätab NouTube alles juba sünkroonitud muudatuse ja salvestab selle seadme versioonist koopia. Koopia saad taastada lehelt **Sünkroonimine**.

## Teisele sünkroonimiskontole üleminek

Kui selles seadmes on mõne teise NouTube'i konto andmeid, peatub sünkroonimine, kuni teed valiku:

- **Kasuta selle konto andmeid:** Asenda selles seadmes olevad andmed.
- **Ühenda selle seadme andmed kontoga:** Lisa kontole see, mis on olemas ainult selles seadmes.

NouTube teeb enne sellest seadmest varukoopia, olenemata sinu valikust. Selle failidena salvestamiseks puuduta **Ekspordi vahetuse-eelsed andmed**.

Kuidas NouTube sinu andmeid käitleb, loe [privaatsuspoliitikast](https://inks.page/p/privacy).
