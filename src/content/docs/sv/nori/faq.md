---
title: FAQ
description: Vanliga frågor och svar om Nori.
sidebar:
  order: 9
---

## Hur sparar jag länkar till Nori från min mobila webbläsare?

Använd systemets vanliga delningsmeny:

1. I din webbläsare (Chrome, Firefox, Safari, Brave etc.), tryck på **Dela**.
2. Välj **Nori** i listan över appar.
3. Välj mållistan där du vill spara länken, eller aktivera **Snabbspara delade länkar** i inställningarna för att spara direkt till en förvald lista utan bekräftelse.

## Kan jag öppna bokmärken direkt i min webbläsarapp istället för en flik i appen?

Ja. Gå till **Inställningar → Allmänt** och aktivera **Öppna länkar i standardwebbläsare**. När det är aktiverat skickas webbadressen omedelbart till telefonens standardwebbläsare så fort du trycker på ett bokmärke.

## Varför kan jag inte se mina sparade sociala inlägg?

Sparade inlägg visas bara när **Bokmärkesvy** är inställd på **Förhandsvisning** i **Inställningar → Utseende**. Om ett inlägg fortfarande visas som en vanlig länk kan du [spara det själv](/sv/nori/saved-posts/).

## Hur importerar jag mina bokmärken från webbläsare på datorn?

Exportera dina befintliga bokmärken till en HTML-fil:

- **Chrome / Brave / Edge**: Öppna Bokmärkeshanteraren (`Ctrl+Shift+O` eller `Cmd+Option+B`) → klicka på trepunktsmenyn `⋮` → välj **Exportera bokmärken**.
- **Firefox**: Öppna Arkiv/Bibliotek (`Ctrl+Shift+O` eller `Cmd+Shift+O`) → **Importera och säkerhetskopiera** → **Exportera bokmärken till HTML…**.
- **Safari**: Arkiv → **Exportera bokmärken…**.

Gå sedan i Nori till **Inställningar → Bokmärken → Importera bokmärken**, välj `.html`-filen så importerar Nori alla länkar och mappar till motsvarande listor.

## Kan jag säkerhetskopiera och återställa mina bokmärken?

Ja. Under **Inställningar → Bokmärken**:

- **Exportera säkerhetskopia**: Sparar en fullständig JSON-fil med alla listor, bokmärken, taggar och inställningar.
- **Återställ säkerhetskopia**: Återställer data från en befintlig Nori-säkerhetskopia.
- **Exportera HTML / vanlig text**: Skapar en webbläsarkompatibel HTML-fil eller en läsbar textlista.

## Hur fungerar synkronisering mellan flera enheter?

Nori Sync kopplar ihop dina mobilappar, skrivbordsappar och webbläsartillägg:

- Bokmärken sparas lokalt på varje enhet för fullständig offlinefunktionalitet.
- När du är ansluten synkroniseras ändringar sömlöst mellan alla aktiva enheter.

## Spårar webbläsartillägget min surfaktivitet?

Nej. Nori övervakar inte din surfhistorik. Tillägget tar endast emot webbadresser när du öppnar popup-rutan och klickar för att bokmärka den aktuella fliken. Om du bokmärker ett socialt inlägg hämtar det även inlägget för att [spara en kopia](/sv/nori/saved-posts/) på din enhet. Du kan stänga av detta i inställningarna.

## Var kan jag rapportera problem eller föreslå nya funktioner?

All utveckling och ärendehantering sker på GitHub:

- [nonbili/Nori Issues](https://github.com/nonbili/Nori/issues)
