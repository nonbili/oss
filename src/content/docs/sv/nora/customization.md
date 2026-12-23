---
title: Egna stilar och skript
description: Dölj delar av sociala webbplatser och lägg till egen CSS och JavaScript i Nora.
sidebar:
  order: 8
---
Nora har reglage för att dölja vanliga distraktioner. Du kan också lägga till egen CSS och JavaScript på vilken webbplats som helst.

## Använd de inbyggda alternativen

Öppna **Inställningar → Tjänster**. Alternativen för en webbplats finns under dess namn:

- **Facebook:** Dölj flödet.
- **Reddit:** Dölj spelinlägg, eller öppna gamla Reddit på Android och iOS.
- **X:** Dölj tidslinjeflikarna på startsidan, Grok, rekommendationer eller antal interaktioner. Du kan också börja på **Följer** och visa de senaste sökresultaten först.

Bara **Dölj nedre navigeringsfältet på X vid scrollning** är på när du installerar Nora. Du kan också stänga av en webbplats här för att ta bort den från sidan Ny flik.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Tjänster</h2>
    <p class="screenshot-card__body">
      Alternativ för varje webbplats. X har flest.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/services.webp" width="1080" height="2220" alt="Noras inställningar för Tjänster med reglagen för X, bland annat ”Dölj Grok-gränssnittet på X” och ”Dölj antal interaktioner på X”" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Användarstilar och skript</h2>
    <p class="screenshot-card__body">
      Slå på eller stäng av dina egna stilar och skript.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/styles.webp" width="1080" height="2220" alt="Noras sida ”Användarstilar och skript” med exempel på egna stilar och skript, alla med varsitt reglage" />
    </div>
  </figure>
</div>

## Lägg till en stil

1. Öppna **Inställningar → Användarstilar och skript** och tryck på **Lägg till stil**.
2. Ange ett namn och skriv vilka webbplatser stilen gäller för i **Globmönster för värdar**.
3. Skriv din CSS, eller välj **Importera CSS** för att läsa in en fil.
4. Tryck på **Förhandsvisa** för att prova stilen i den aktuella fliken och spara sedan.

Det här exemplet döljer bilderna i inlägg på X:

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Redigera anpassad stil</h2>
    <p class="screenshot-card__body">
      Välj webbplatser, hoppa över vissa sidor och förhandsvisa resultatet.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/style-editor.webp" width="1080" height="2220" alt="Noras redigerare för anpassade stilar med fält för namn, globmönster för värdar, undantagna sökvägar och CSS" />
    </div>
  </figure>
</div>

## Välj var något ska gälla

Avgränsa flera poster med kommatecken.

| **Globmönster för värdar** | Matchar |
| --- | --- |
| `reddit.com` | `reddit.com`. Stilar matchar även `www.reddit.com`, men det gör inte skript. |
| `*.reddit.com` | Alla underdomäner, till exempel `www.reddit.com` och `old.reddit.com` |

Använd **Undanta sökvägar** för att hoppa över vissa sidor på de webbplatserna. Nora jämför varje post med hela sökvägen och frågedelen i adressen, och `*` matchar vad som helst:

| **Undanta sökvägar** | Hoppar över |
| --- | --- |
| `/groups/*` | Alla sidor under `/groups/` |
| `*search_results*` | Alla sidor med `search_results` i sökvägen eller frågedelen |

## Lägg till ett skript

Tryck på **Lägg till skript** på samma sida. Ett skript körs en gång varje gång en matchande sida läses in. Tryck på **Kör** för att prova det i den aktuella fliken.

**Fäst i verktygsraden** lägger till en knapp för skriptet i verktygsraden på matchande webbplatser, så att du kan köra det när du behöver.

Du kan också importera en userscript-fil. Nora läser dess namn, webbplatserna i `@match` och `@include` samt undantagen. Bara webbplatsdelen av `@match` används, inte sökvägen. Nora har inte de `GM_`-funktioner som vissa userscript behöver, så de skripten kanske inte fungerar.

Om ett skript fortsätter att köras medan du rör dig på en webbplats kan det anropa `noraUserScript.isExcluded()` för att kontrollera om det ska pausa på den aktuella sidan.

Ett skript kan läsa och ändra allt på webbplatserna det matchar, även ditt konto där. Lägg bara till skript som du litar på.

## När något slutar fungera

Webbplatser ändras ofta, och då kan en stil eller ett skript sluta fungera. Stäng av dina stilar och skript ett i taget för att hitta orsaken. Korta regler för en enda webbplats är lättast att laga.
