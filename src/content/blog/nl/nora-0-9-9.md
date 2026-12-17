---
title: 'Nora 0.9.9 brengt tabbladen binnen duimbereik op Android'
description: 'Wissel van tabblad onderaan je scherm, sla specifieke pagina’s over in aangepaste stijlen en scripts en doorzoek Xueqiu vanaf een nieuw tabblad.'
date: 2026-12-17
product: nora
---

Tik op het aantal tabbladen op een Android-telefoon en je tabbladen schuiven vanaf de onderkant van het scherm omhoog. Nora opent de lijst bij je huidige tabblad, terwijl **+** en **Alles sluiten** altijd zichtbaar blijven tijdens het scrollen. Tik op een tabblad om te wisselen, of veeg vanaf de bovenkant van de lijst omlaag om deze te sluiten.

![De tabbladwisselaar van Nora op Android met Wikipedia, GitHub en het geselecteerde tabblad Nonbili OSS in een paneel onderaan het scherm](/blog/nora-0-9-9/tab-switcher.webp "Het huidige tabblad is gemarkeerd in de lijst.")

Wil je ook de snelkoppelingen op een nieuw tabblad binnen handbereik hebben? Schakel **Eenhandige modus** in via **Instellingen → Uiterlijk → Werkbalk**. Deze instelling stond voorheen in de tabbladwisselaar. Nu verplaatst ze snelkoppelingen naar onderaan het scherm zonder de hoogte van de tabbladlijst te beperken.

## Specifieke pagina’s overslaan in aangepaste stijlen en scripts

Een aangepaste stijl die artikelen makkelijker leesbaar maakt, kan groepspagina’s en zoekresultaten soms in een smalle kolom persen. Die pagina’s kun je nu ongemoeid laten.

Open de stijl via **Instellingen → Gebruikersstijlen en -scripts** en vul `/groups/*, *search_results*` in bij **Paden uitsluiten**. Nora controleert elk door komma’s gescheiden patroon tegen het pad en de queryreeks van de pagina. De `*` komt overeen met willekeurige tekst.

- `/groups/*` slaat elke pagina onder `/groups/` over, zoals `/groups/42/`.
- `*search_results*` slaat elke pagina over met `search_results` ergens in het pad of de query, zoals `/browse?view=search_results`.

![De editor voor aangepaste stijlen in Nora met example.com bij Hostpatronen en /groups/\*, \*search_results\* bij Paden uitsluiten](/blog/nora-0-9-9/exclude-paths.webp "Scheid meerdere uitzonderingen met een komma.")

Nora verwijdert de stijl zodra je een uitgesloten pagina bezoekt en past deze weer toe wanneer je die verlaat, zelfs als de site van pagina wisselt zonder opnieuw te laden.

Aangepaste scripts hebben hetzelfde veld **Paden uitsluiten**. Nora start een script niet op een uitgesloten pagina. Blijft je script actief terwijl je tussen pagina’s navigeert, dan kan het `noraUserScript.isExcluded()` aanroepen om te bepalen wanneer het moet pauzeren.

Voor stijlen geldt dat het invullen van `example.com` bij **Hostpatronen** nu ook `www.example.com` omvat. **Voorbeeld** waarschuwt je bovendien als de stijl niet actief blijft omdat deze is uitgeschakeld, de host niet overeenkomt of de pagina is uitgesloten.

## Xueqiu toevoegen aan een nieuw tabblad

Je kunt de snelkoppeling en de zoekfunctie afzonderlijk inschakelen. Beide staan standaard uit.

- Schakel in **Instellingen → Diensten** de optie **Xueqiu** in om de snelkoppeling aan een nieuw tabblad toe te voegen.
- Schakel in **Instellingen → Zoeken** de optie **Xueqiu** in om de site rechtstreeks vanaf een nieuw tabblad te doorzoeken.

## Wat er verder is veranderd

- **X** — Als advertentieblokkering aanstaat, filtert Nora nu advertenties in zowel de nieuwe als de vorige versie van de webclient van X.
- **Android** — Op pagina’s met veel afbeeldingen kon lang indrukken de verkeerde afbeelding opslaan. Nora slaat nu de afbeelding op die je aanraakt.
- **iPadOS** — De werkbalk sluit nu netjes aan op de vensterknoppen zonder deze te overlappen.
- **Talen** — Met Japans, Nederlands, Thais en Perzisch ondersteunt Nora nu 26 talen. Deze versie corrigeert ook bestaande vertalingen en vult ontbrekende teksten aan. Kies een taal via **Instellingen → Uiterlijk → Taal** of [help mee Nora te vertalen op Weblate](https://hosted.weblate.org/projects/nora).

[Bekijk de wijzigingen op GitHub](https://github.com/nonbili/Nora/compare/v0.9.8...v0.9.9).

## Nora downloaden

[Installeer of update Nora](/nl/nora/install/), of bekijk de [Nora-documentatie](/nl/nora/) voor meer informatie.
