---
title: Egna stilar och skript
description: Lägg till egen CSS och JavaScript på YouTube och YouTube Music i NouTube.
sidebar:
  order: 8
---
NouTube har reglage för att dölja Shorts, kommentarer och andra delar av YouTube. Läs om dem i [Uppspelning och distraktionsfritt tittande](/sv/noutube/playback/). För allt annat kan du lägga till egen CSS och JavaScript i **Inställningar → Användarstilar och skript**.

## Lägg till en stil

1. Tryck på **Lägg till stil** och ange ett namn.
2. Skriv din CSS, eller tryck på mappknappen för att läsa in en fil.
3. Tryck på **Spara**.

Det här exemplet gör videornas miniatyrer grå:

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

Stilar gäller både YouTube och YouTube Music. YouTube använder olika sidor på telefoner och datorer, så en stil som är skriven för den ena kanske inte fungerar på den andra.

## Lägg till ett skript

1. Tryck på **Lägg till skript** och ange ett namn.
2. Skriv din JavaScript, eller tryck på mappknappen för att läsa in en fil.
3. Tryck på **Kör** för att prova det på den aktuella sidan och tryck sedan på **Spara**.

Det här exemplet skrollar tillbaka till sidans början:

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

Det finns två alternativ för varje skript:

- **Fäst i verktygsfältet:** Lägg till en knapp i verktygsfältet så att du kan köra skriptet när du behöver det. Om du fäster flera skript öppnar knappen en lista.
- **Kör när dokumentet startar:** Kör skriptet innan sidan byggs upp. Använd det för skript som behöver ändra något innan YouTube läses in. Det finns ännu inte på datorn.

Skript som är på körs också varje gång en sida läses in, även de som är fästa. När du går från en video till en annan läses oftast ingen ny sida in, så skriptet körs inte igen.

![NouTubes redigerare för anpassade stilar med en stil som heter ”Gray thumbnails”](/screenshots/noutube/customization/style-editor.webp "En stil behöver bara ett namn och lite CSS.")
![NouTubes redigerare för anpassade skript med ett skript som heter ”Back to top” och är fäst i verktygsfältet](/screenshots/noutube/customization/script-editor.webp "Prova ett skript med ”Kör” innan du sparar det.")

## Importera ett userscript

När du läser in en userscript-fil läser NouTube av dess namn och när det ska köras. Reglerna i `@match` ignoreras, så skriptet körs på både YouTube och YouTube Music. NouTube har inte de `GM_`-funktioner som vissa userscript behöver, så de skripten kanske inte fungerar.

Ett skript kan läsa och ändra allt på YouTube, även ditt konto om du är inloggad. Lägg bara till skript som du litar på.

## Säkerhetskopiera dina stilar och skript

**Exportera inställningar** i **Inställningar → Importera och exportera** sparar dina stilar och skript tillsammans med dina inställningar. Se [Synkronisering och säkerhetskopiering](/sv/noutube/sync-and-backup/).

## När något slutar fungera

YouTube ändras ofta, och då kan en stil eller ett skript sluta fungera. Använd reglagen i **Användarstilar och skript** för att stänga av dem en i taget och hitta orsaken. Korta regler är lättast att laga.
