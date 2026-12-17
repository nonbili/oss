---
title: 'Nora 0.9.9 gör flikarna lätta att nå med tummen på Android'
description: 'Byt flik från skärmens nederkant, undanta specifika sidor i anpassade stilar och skript och sök på Xueqiu från en ny flik.'
date: 2026-12-17
product: nora
---

Tryck på flikräknaren på en Android-telefon så glider dina flikar upp från skärmens nederkant. Nora öppnar listan vid din aktuella flik, med **+** och **Stäng allt** alltid synliga medan du skrollar. Tryck på en flik för att byta, eller svep nedåt från listans överkant för att stänga den.

![Noras flikväxlare på Android som visar Wikipedia, GitHub och den valda fliken Nonbili OSS i ett fält längst ned på skärmen](/blog/nora-0-9-9/tab-switcher.webp "Den aktuella fliken är markerad i listan.")

Vill du också ha genvägarna på en ny flik inom räckhåll? Slå på **Enhands-läge** under **Inställningar → Utseende → Verktygsrad**. Den här inställningen låg tidigare i flikväxlaren. Nu flyttar den genvägarna mot nederkanten utan att begränsa höjden på fliklistan.

## Hoppa över specifika sidor i anpassade stilar och skript

En anpassad stil som gör artiklar lättare att läsa kan också klämma ihop gruppsidor och sökresultat i en smal kolumn. Nu kan du lämna de sidorna ifred.

Öppna stilen under **Inställningar → Användarstilar och skript** och ange `/groups/*, *search_results*` i **Undanta sökvägar**. Nora kontrollerar varje kommaseparerat mönster mot sidans sökväg och frågesträng. `*` matchar vilken text som helst.

- `/groups/*` hoppar över alla sidor under `/groups/`, till exempel `/groups/42/`.
- `*search_results*` hoppar över alla sidor som har `search_results` någonstans i sökvägen eller frågesträngen, till exempel `/browse?view=search_results`.

![Noras redigerare för anpassade stilar med example.com i Globmönster för värdar och /groups/\*, \*search_results\* i Undanta sökvägar](/blog/nora-0-9-9/exclude-paths.webp "Separera flera undantag med kommatecken.")

Nora tar bort stilen när du besöker en undantagen sida och tillämpar den igen när du lämnar sidan, även om webbplatsen byter sida utan att ladda om.

Anpassade skript har samma fält för **Undanta sökvägar**. Nora startar inte ett skript på en undantagen sida. Om ditt skript fortsätter att köras när du navigerar mellan sidor kan det anropa `noraUserScript.isExcluded()` för att avgöra när det ska pausa.

För stilar täcker `example.com` i **Globmönster för värdar** nu även `www.example.com`. **Förhandsvisa** varnar också om stilen inte kommer att vara aktiv eftersom den är avstängd, värden inte matchar eller sidan är undantagen.

## Lägg till Xueqiu på en ny flik

Du kan aktivera genvägen och sökningen var för sig. Båda är avstängda som standard.

- Slå på **Xueqiu** under **Inställningar → Tjänster** för att lägga till den bland genvägarna på en ny flik.
- Aktivera **Xueqiu** under **Inställningar → Sök** för att söka på webbplatsen direkt från en ny flik.

## Övriga ändringar

- **X** – Om du har annonsblockering aktiverad filtrerar Nora nu annonser i både den nya och den tidigare versionen av X:s webbklient.
- **Android** – På sidor med många bilder kunde ett långt tryck spara fel bild. Nora sparar nu den bild du tryckte på.
- **iPadOS** – Verktygsraden ligger nu i linje med fönsterkontrollerna utan att överlappa dem.
- **Språk** – Japanska, nederländska, thailändska och persiska innebär att Nora nu har stöd för 26 språk. Den här versionen rättar även befintliga översättningar och fyller i sådant som saknas. Välj språk under **Inställningar → Utseende → Språk** eller [hjälp till att översätta Nora på Weblate](https://hosted.weblate.org/projects/nora).

[Se ändringarna på GitHub](https://github.com/nonbili/Nora/compare/v0.9.8...v0.9.9).

## Skaffa Nora

[Installera eller uppdatera Nora](/sv/nora/install/), eller utforska [Nora-dokumentationen](/sv/nora/) för att lära dig mer.
