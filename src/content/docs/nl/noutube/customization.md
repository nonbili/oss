---
title: Eigen stijlen en scripts
description: Voeg in NouTube je eigen CSS en JavaScript toe aan YouTube en YouTube Music.
sidebar:
  order: 8
---
NouTube heeft schakelaars om Shorts, reacties en andere onderdelen van YouTube te verbergen. Zie daarvoor [Afspelen en afleidingsvrij kijken](/nl/noutube/playback/). Voor al het andere kun je je eigen CSS en JavaScript toevoegen in **Instellingen → Gebruikersstijlen & scripts**.

## Een stijl toevoegen

1. Tik op **Stijl toevoegen** en vul een naam in.
2. Schrijf je CSS, of tik op de mapknop om een bestand te laden.
3. Tik op **Opslaan**.

Dit voorbeeld maakt de thumbnails van video's grijs:

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

Stijlen gelten voor zowel YouTube als YouTube Music. YouTube gebruikt andere pagina's op telefoons dan op computers, dus een stijl die voor de ene is geschreven, werkt mogelijk niet op de andere.

## Een script toevoegen

1. Tik op **Script toevoegen** en vul een naam in.
2. Schrijf je JavaScript, of tik op de mapknop om een bestand te laden.
3. Tik op **Uitvoeren** om het op de huidige pagina te proberen en tik daarna op **Opslaan**.

Dit voorbeeld scrolt terug naar de bovenkant van de pagina:

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

Voor elk script zijn er twee opties:

- **Vastmaken aan werkbalk:** Zet een knop in de werkbalk, zodat je het script kunt uitvoeren wanneer je het nodig hebt. Als je meerdere scripts vastmaakt, opent de knop een lijst.
- **Uitvoeren bij documentstart:** Voer het script uit voordat de pagina wordt opgebouwd. Gebruik dit voor scripts die iets moeten wijzigen voordat YouTube laadt. Op desktop is dit nog niet beschikbaar.

Scripts die aanstaan, worden ook uitgevoerd telkens wanneer een pagina wordt geladen, ook als ze zijn vastgemaakt. Als je van de ene video naar de andere gaat, wordt er meestal geen nieuwe pagina geladen, dus dan wordt het script niet opnieuw uitgevoerd.

![Editor voor aangepaste stijlen in NouTube met een stijl met de naam ‘Gray thumbnails’](/screenshots/noutube/customization/style-editor.webp "Een stijl heeft alleen een naam en wat CSS nodig.")
![Editor voor aangepaste scripts in NouTube met een script met de naam ‘Back to top’ dat aan de werkbalk is vastgemaakt](/screenshots/noutube/customization/script-editor.webp "Probeer een script met ‘Uitvoeren’ voordat je het opslaat.")

## Een userscript importeren

Als je een userscriptbestand laadt, leest NouTube de naam en wanneer het moet worden uitgevoerd. De `@match`-regels worden genegeerd, dus het script wordt op zowel YouTube als YouTube Music uitgevoerd. NouTube biedt niet de `GM_`-functies die sommige userscripts nodig hebben, dus die scripts werken mogelijk niet.

Een script kan alles op YouTube lezen en wijzigen, ook je account als je bent ingelogd. Voeg alleen scripts toe die je vertrouwt.

## Een back-up van je stijlen en scripts maken

**Instellingen exporteren** in **Instellingen → Import en export** slaat je stijlen en scripts samen met je instellingen op. Zie [Synchronisatie en back-up](/nl/noutube/sync-and-backup/).

## Als iets niet meer werkt

YouTube verandert vaak, en daardoor kan een stijl of script kapotgaan. Zet ze met de schakelaars in **Gebruikersstijlen & scripts** één voor één uit om de oorzaak te vinden. Korte regels zijn het makkelijkst te herstellen.
