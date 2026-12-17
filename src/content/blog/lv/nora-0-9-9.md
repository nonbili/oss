---
title: 'Nora 0.9.9 pārceļ cilnes īkšķa aizsniedzamībā operētājsistēmā Android'
description: 'Pārslēdziet cilnes no ekrāna apakšas, izlaidiet noteiktas lapas pielāgotajos stilos un skriptos un meklējiet Xueqiu tieši no jaunas cilnes.'
date: 2026-12-17
product: nora
---

Pieskarieties cilņu skaitam Android tālrunī, un jūsu cilnes izslīdēs no ekrāna apakšas. Nora atver sarakstu pie pašreizējās cilnes, un ritināšanas laikā pogas **+** un **Aizvērt visas** vienmēr paliek redzamas. Pieskarieties cilnei, lai pārslēgtos, vai pavelciet uz leju no saraksta augšdaļas, lai to aizvērtu.

![Nora cilņu pārslēdzējs operētājsistēmā Android, kurā apakšējā panelī redzamas Wikipedia, GitHub un atlasītā Nonbili OSS cilne](/blog/nora-0-9-9/tab-switcher.webp "Pašreizējā cilne sarakstā ir izcelta.")

Vēlaties, lai arī jaunās cilnes saīsnes būtu ērti aizsniedzamas? Ieslēdziet **Vienas rokas režīmu** sadaļā **Iestatījumi → Izskats → Rīkjosla**. Iepriekš šis iestatījums atradās cilņu pārslēdzējā. Tagad tas pārvieto saīsnes tuvāk ekrāna apakšai, neierobežojot cilņu saraksta augstumu.

## Izlaidiet noteiktas lapas pielāgotajos stilos un skriptos

Pielāgots stils, kas padara rakstus vieglāk lasāmus, var arī saspiest grupu lapas un meklēšanas rezultātus šaurā kolonnā. Tagad šīs lapas varat atstāt neskartas.

Atveriet stilu sadaļā **Iestatījumi → Lietotāja stili un skripti** un laukā **Izslēgt ceļus** ievadiet `/groups/*, *search_results*`. Nora pārbauda katru ar komatu atdalīto šablonu pret lapas ceļu un vaicājuma virkni. Simbols `*` atbilst jebkuram tekstam.

- `/groups/*` izlaiž katru lapu zem `/groups/`, piemēram, `/groups/42/`.
- `*search_results*` izlaiž jebkuru lapu, kuras ceļā vai vaicājumā ir `search_results`, piemēram, `/browse?view=search_results`.

![Nora pielāgoto stilu redaktors ar example.com laukā Resursdatora šabloni un /groups/\*, \*search_results\* laukā Izslēgt ceļus](/blog/nora-0-9-9/exclude-paths.webp "Vairākus izņēmumus atdaliet ar komatu.")

Nora noņem stilu, kad apmeklējat izslēgtu lapu, un piemēro to no jauna, kad no tās aizejat, pat ja vietne maina lapas bez pārlādēšanas.

Pielāgotajiem skriptiem ir tāds pats lauks **Izslēgt ceļus**. Nora nepalaidīs skriptu izslēgtā lapā. Ja jūsu skripts turpina darboties, pārvietojoties starp lapām, tas var izsaukt `noraUserScript.isExcluded()`, lai izlemtu, kad apturēt darbību.

Stiliem `example.com` ievadīšana laukā **Resursdatora šabloni** tagad aptver arī `www.example.com`. **Priekšskatījums** arī brīdinās, ja stils nepaliks aktīvs, jo tas ir izslēgts, resursdators neatbilst vai lapa ir izslēgta.

## Pievienojiet Xueqiu jaunai cilnei

Saīsni un meklēšanu varat ieslēgt atsevišķi. Abas pēc noklusējuma ir izslēgtas.

- Sadaļā **Iestatījumi → Pakalpojumi** ieslēdziet **Xueqiu**, lai pievienotu to jaunās cilnes saīsnēm.
- Sadaļā **Iestatījumi → Meklēšana** ieslēdziet **Xueqiu**, lai meklētu vietnē tieši no jaunas cilnes.

## Kas vēl ir mainījies

- **X** — Ja reklāmu bloķēšana ir ieslēgta, Nora tagad filtrē reklāmas gan jaunajā, gan iepriekšējā X tīmekļa klienta versijā.
- **Android** — Lapās ar daudziem attēliem ilgstošs pieskāriens varēja saglabāt nepareizo attēlu. Tagad Nora saglabā to attēlu, kuram pieskārāties.
- **iPadOS** — Rīkjosla tagad izlīdzinās ar loga vadīklām, tās nepārklājot.
- **Valodas** — Japāņu, holandiešu, taju un persiešu valoda palielina Nora valodu skaitu līdz 26. Šis laidiens arī izlabo esošos tulkojumus un papildina trūkstošos. Izvēlieties valodu sadaļā **Iestatījumi → Izskats → Valoda** vai [palīdziet tulkot Nora vietnē Weblate](https://hosted.weblate.org/projects/nora).

[Skatiet izmaiņas GitHub](https://github.com/nonbili/Nora/compare/v0.9.8...v0.9.9).

## Iegūstiet Nora

[Instalējiet vai atjauniniet Nora](/lv/nora/install/) vai izpētiet [Nora dokumentāciju](/lv/nora/).
