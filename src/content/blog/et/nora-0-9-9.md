---
title: 'Nora 0.9.9 toob Androidis vahelehed pöidla ulatusse'
description: 'Vaheta vahelehti ekraani alaosast, jäta kohandatud stiilides ja skriptides kindlad lehed vahele ning otsi Xueqiust otse uuelt vahelehelt.'
date: 2026-12-17
product: nora
---

Puuduta Androidi telefonis vahelehtede arvu ja vahelehed libisevad ekraani alaosast üles. Nora avab loendi praeguse vahelehe kohalt ning **+** ja **Sulge kõik** püsivad kerimise ajal alati nähtaval. Vahetamiseks puuduta vahelehte või sulgemiseks libista loendi ülaosast alla.

![Nora Androidi vahelehtede vahetaja, mis kuvab ekraani alaosas paneelil vahelehti Wikipedia, GitHub ja valitud Nonbili OSS](/blog/nora-0-9-9/tab-switcher.webp "Praegune vaheleht on loendis esile tõstetud.")

Kas soovid ka uue vahelehe otseteid käeulatuses hoida? Lülita **Ühe käe režiim** sisse menüüs **Seadistused → Välimus → Tööriistariba**. Varem asus see säte vahelehtede vahetajas. Nüüd nihutab see otseteed allapoole, piiramata vahelehtede loendi kõrgust.

## Jäta kohandatud stiilides ja skriptides kindlad lehed vahele

Kohandatud stiil, mis muudab artiklid hõlpsamini loetavaks, võib samas suruda grupilehed ja otsingutulemused kitsasse veergu. Nüüd saad need lehed puutumata jätta.

Ava stiil menüüs **Seadistused → Kasutaja stiilid ja skriptid** ning sisesta väljale **Välistatavad rajad** `/groups/*, *search_results*`. Nora võrdleb iga komaga eraldatud mustrit lehe raja ja päringustringiga. `*` sobitub mis tahes tekstiga.

- `/groups/*` jätab vahele kõik lehed raja `/groups/` all, näiteks `/groups/42/`.
- `*search_results*` jätab vahele kõik lehed, mille rajas või päringus leidub `search_results`, näiteks `/browse?view=search_results`.

![Nora kohandatud stiilide redaktor, kus väljal Hosti mustrid on example.com ja väljal Välistatavad rajad on /groups/\*, \*search_results\*](/blog/nora-0-9-9/exclude-paths.webp "Eralda mitu erandit komaga.")

Nora eemaldab stiili, kui avad välistatud lehe, ja rakendab selle uuesti sealt lahkudes — isegi siis, kui sait vahetab lehti ilma uuesti laadimata.

Kohandatud skriptidel on sama väli **Välistatavad rajad**. Nora ei käivita skripti välistatud lehel. Kui su skript jääb lehtede vahel liikudes tööle, saab see välja kutsuda funktsiooni `noraUserScript.isExcluded()`, et otsustada, millal töö peatada.

Stiilide puhul hõlmab `example.com` sisestamine väljale **Hosti mustrid** nüüd ka aadressi `www.example.com`. **Eelvaade** hoiatab sind samuti, kui stiil ei jää aktiivseks seetõttu, et see on välja lülitatud, host ei ühti või leht on välistatud.

## Lisa Xueqiu uuele vahelehele

Saad otsetee ja otsingu eraldi sisse lülitada. Mõlemad on vaikimisi välja lülitatud.

- Lülita **Xueqiu** sisse menüüs **Seadistused → Teenused**, et lisada see uue vahelehe otseteede hulka.
- Lülita **Xueqiu** sisse menüüs **Seadistused → Otsing**, et otsida saidilt otse uuelt vahelehelt.

## Mis veel muutus

- **X** — Kui reklaamide blokeerimine on sisse lülitatud, filtreerib Nora nüüd reklaamid välja nii X-i veebikliendi uues kui ka eelmises versioonis.
- **Android** — Paljude piltidega lehtedel võis pikk vajutus salvestada vale pildi. Nora salvestab nüüd selle pildi, mida puudutasid.
- **iPadOS** — Tööriistariba joondub nüüd akna juhtnuppudega neid katmata.
- **Keeled** — Jaapani, hollandi, tai ja pärsia keel tõstavad Nora keelte arvu 26-ni. See versioon parandab ka olemasolevaid tõlkeid ja lisab puuduvad. Vali keel menüüs **Seadistused → Välimus → Keel** või [aita Norat Weblate'is tõlkida](https://hosted.weblate.org/projects/nora).

[Vaata muudatusi GitHubis](https://github.com/nonbili/Nora/compare/v0.9.8...v0.9.9).

## Hangi Nora

[Paigalda või uuenda Nora](/et/nora/install/) või tutvu [Nora dokumentatsiooniga](/et/nora/).
