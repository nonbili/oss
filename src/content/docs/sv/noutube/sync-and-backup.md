---
title: Synkronisering och säkerhetskopiering
description: Vad NouTube synkroniserar mellan enheter, vad som stannar på din enhet och hur du säkerhetskopierar och återställer dina inställningar.
sidebar:
  order: 8.5
---
Spara en säkerhetskopia gratis, eller använd NouTubes valfria betalplan för att synkronisera dina enheter. Inget av alternativen omfattar dina inloggningar, så du behöver logga in på dina konton igen på en ny enhet.

## Vad som ingår

En säkerhetskopia är två filer, en för biblioteket och en för inställningarna.

| | Säkerhetskopia | Synkronisering |
| --- | --- | --- |
| Bibliotek och mappar | Biblioteksfil | Ja |
| Inställningar | Inställningsfil | Ja |
| Egna stilar och skript | Inställningsfil | Ja |
| Blockeringslista | Inställningsfil | Nej |
| Visningshistorik | Nej | Nej |
| Kö | Nej | Nej |
| Nedladdade filer och nedladdningsmapp | Nej | Nej |
| Proxyns användarnamn och lösenord | Nej | Nej |

Kanalerna i **Flöden** kommer från ditt bibliotek, så de följer med det.

## Skapa en säkerhetskopia

**Inställningar → Importera och exportera**:

- **Exportera bokmärken till en CSV-fil** sparar ditt bibliotek med dess mappar.
- **Exportera inställningar** sparar inställningar, blockeringslista, stilar och skript i en JSON-fil.

![NouTubes sida för import och export med tre importalternativ och två exportalternativ](/screenshots/noutube/sync-and-backup/import-export.webp "Exportera båda filerna för att spara bibliotek och inställningar.")

## Återställ en säkerhetskopia

Använd alternativet som passar filen på samma sida:

- **Importera en lista med länkar** tar emot CSV-filen. Objekten **läggs till** i ditt bibliotek.
- **Importera inställningar** tar emot JSON-filen. Dina nuvarande inställningar, blockeringslistan, stilarna och skripten **ersätts**.

NouTube varnar dig om filen innehåller egna skript som är på. Importera bara filer som du litar på.

Se [Flytta dina YouTube-prenumerationer](/sv/noutube/library/#flytta-dina-youtube-prenumerationer) för att ta med prenumerationer och spellistor från ett Google-konto.

## Synkronisera dina enheter

Öppna **Inställningar → Synkronisering** och logga in på ett NouTube-konto. **Nuvarande abonnemang** visar om synkronisering ingår i din plan. Logga sedan in på samma konto på dina andra enheter. Tryck på **Login NouTube** för att logga in. Det är ett NouTube-konto, inte ditt Google-konto.

Ändringar från alla dina enheter slås ihop. Om två enheter ändrar samma sak behåller NouTube ändringen som redan är synkroniserad och sparar en kopia av den här enhetens version. Du kan återställa kopian från sidan **Synkronisering**.

## Byt till ett annat synkroniseringskonto

Om den här enheten har data från ett annat NouTube-konto pausas synkroniseringen tills du väljer:

- **Använd detta kontos data:** Ersätt det som finns på den här enheten.
- **Slå samman denna enhet med kontot:** Lägg till det som bara finns på den här enheten i kontot.

NouTube sparar först en säkerhetskopia av den här enheten, vad du än väljer. Tryck på **Exportera data från före bytet** för att spara den som filer.

Läs [integritetspolicyn](https://inks.page/p/privacy) för att se hur NouTube hanterar dina data.
