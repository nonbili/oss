---
title: Eigen stijlen en scripts
description: Verberg onderdelen van sociale sites en voeg je eigen CSS en JavaScript toe in Nora.
sidebar:
  order: 8
---
Nora heeft schakelaars om veelvoorkomende afleidingen te verbergen. Je kunt ook je eigen CSS en JavaScript toevoegen aan elke site.

## De ingebouwde opties gebruiken

Open **Instellingen → Diensten**. De opties voor een site staan onder de naam ervan:

- **Facebook:** De feed verbergen.
- **Reddit:** Gameberichten verbergen, of op Android en iOS het oude Reddit openen.
- **X:** De tabbladen van de starttijdlijn, Grok, aanbevelingen of interactieaantallen verbergen. Je kunt ook beginnen bij **Volgend** en de nieuwste zoekresultaten eerst tonen.

Alleen **Onderste navigatiebalk van X verbergen bij scrollen** staat aan als je Nora installeert. Je kunt hier ook een site uitzetten om die van de nieuwtabbladpagina te halen.

![De instellingen voor Diensten in Nora met de schakelaars voor X, waaronder ‘Grok-interface op X verbergen’ en ‘Interactieaantallen op X verbergen’](/screenshots/nora/customization/services.webp "Opties per site. X heeft de meeste.")
![De pagina ‘Gebruikersstijlen en scripts’ in Nora met voorbeelden van eigen stijlen en scripts, elk met een schakelaar](/screenshots/nora/customization/styles.webp "Zet je eigen stijlen en scripts aan of uit.")

## Een stijl toevoegen

1. Open **Instellingen → Gebruikersstijlen en scripts** en tik op **Stijl toevoegen**.
2. Vul een naam in en geef bij **Hostpatronen (glob)** op voor welke sites de stijl is.
3. Schrijf je CSS, of kies **CSS importeren** om een bestand te laden.
4. Tik op **Voorbeeld** om de stijl op het huidige tabblad te proberen en sla hem daarna op.

Dit voorbeeld verbergt de afbeeldingen in berichten op X:

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

![De editor voor aangepaste stijlen in Nora met velden voor naam, hostpatronen, uitgesloten paden en CSS](/screenshots/nora/customization/style-editor.webp "Kies de sites, sla bepaalde pagina's over en bekijk een voorbeeld van het resultaat.")

## Kiezen waar iets geldt

Scheid meerdere waarden met komma's.

| **Hostpatronen (glob)** | Geldt voor |
| --- | --- |
| `reddit.com` | `reddit.com`. Stijlen gelden ook voor `www.reddit.com`, maar scripts niet. |
| `*.reddit.com` | Elk subdomein, zoals `www.reddit.com` en `old.reddit.com` |

Wil je op die sites bepaalde pagina's overslaan, gebruik dan **Paden uitsluiten**. Nora vergelijkt elke waarde met het volledige pad en de query van het adres, en `*` staat voor willekeurige tekst:

| **Paden uitsluiten** | Slaat over |
| --- | --- |
| `/groups/*` | Elke pagina onder `/groups/` |
| `*search_results*` | Elke pagina met `search_results` in het pad of de query |

## Een script toevoegen

Tik op dezelfde pagina op **Script toevoegen**. Een script wordt één keer uitgevoerd telkens wanneer een passende pagina wordt geladen. Tik op **Uitvoeren** om het op het huidige tabblad te proberen.

**Vastmaken aan werkbalk** zet op passende sites een knop voor het script in de werkbalk, zodat je het kunt uitvoeren wanneer je het nodig hebt.

Je kunt ook een userscriptbestand importeren. Nora leest de naam, de sites uit `@match` en `@include`, en de uitsluitingen. Van `@match` wordt alleen het sitegedeelte gebruikt, niet het pad. Nora biedt niet de `GM_`-functies die sommige userscripts nodig hebben, dus die scripts werken mogelijk niet.

Als een script blijft draaien terwijl je binnen een site navigeert, kan het `noraUserScript.isExcluded()` aanroepen om te controleren of het op de huidige pagina moet pauzeren.

Een script kan alles lezen en wijzigen op de sites waarvoor het geldt, ook je account daar. Voeg alleen scripts toe die je vertrouwt.

## Als iets niet meer werkt

Sites veranderen vaak, en daardoor kan een stijl of script kapotgaan. Zet je stijlen en scripts één voor één uit om de oorzaak te vinden. Korte regels voor één site zijn het makkelijkst te herstellen.
