---
title: Skrivbord
description: Använd flikgrupper med kolumnvy, delad vy och rutnätsvy i Nora på Linux, macOS och Windows.
sidebar:
  order: 7
---
Nora för Linux, macOS och Windows kan visa flera webbplatser sida vid sida. [Installera appen](/sv/nora/install/) eller ladda ned den från [GitHub Releases](https://github.com/nonbili/Nora-Desktop/releases/latest) och ordna sedan dina flikar i grupper.

Flikarna visas i sidofältet. Pilen längst ned i sidofältet gör det smalare, och **⋮**-menyn bredvid öppnar verktygen och inställningarna.

## Välj en vy

Varje flikgrupp har en av tre vyer:

:::screenshots{.desktop}
## Kolumnvy

![Noras kolumnvy med Bluesky, Mastodon och Threads i kolumner och tre flikgrupper i sidofältet](/screenshots/nora/desktop/deck.webp "Lika breda kolumner. Skrolla i sidled när alla inte får plats i fönstret.")

## Delad vy

![Noras delade vy med NASA på Tumblr bredvid rymdcommunityn på Reddit](/screenshots/nora/desktop/split.webp "Flikarna delar på hela fönstret. En ny flik lägger till en kolumn.")

## Rutnätsvy

![Noras rutnätsvy med Bluesky, Mastodon och Pinterest och en lista med flikar att lägga till på den fjärde platsen](/screenshots/nora/desktop/grid.webp "Upp till fyra flikar på två rader. Fyll en tom plats med en öppen flik eller en ny.")
:::

## Skapa en grupp

1. Högerklicka på en tom del av sidofältet.
2. Välj **Ny kolumnvy**, **Ny delad vy** eller **Ny rutnätsvy**.
3. Dra flikar från sidofältet till gruppen.

Om du vill utgå från en flik som du redan har högerklickar du på den och väljer **Ny grupp från flik**. Då skapas en grupp i kolumnvy.

Klicka på en grupps namn för att visa alla dess flikar. Klicka på en flik utanför grupperna för att bara visa den fliken.

## Ordna en grupp

Högerklicka på en grupps namn för att byta vy, lägga till en flik eller välja något av följande:

- **Byt namn på grupp:** Ge gruppen ett namn som du känner igen.
- **Dela upp grupp:** Ta bort gruppen och behåll dess flikar.
- **Stäng grupp och flikar:** Stäng allt i gruppen.

Du kan också dra:

- En flik i sidofältet för att flytta den till en annan grupp eller ut ur sin grupp.
- Det övre fältet på en sida för att ändra ordningen i en vy.
- En länk till en grupp för att öppna den där.

Om du byter till **Rutnätsvy** för en grupp med fler än fyra flikar flyttas de extra flikarna ut ur gruppen men förblir öppna.

Om du vill göra kolumnerna i kolumnvyn bredare eller smalare ändrar du **Flikbredd i kolumnvy** i **Inställningar → Utseende**. Standardvärdet är 400 pixlar.

![Menyn i Noras sidofält med ”Ny kolumnvy”, ”Ny delad vy” och ”Ny rutnätsvy”](/screenshots/nora/desktop/new-group.webp "Högerklicka under flikarna för att skapa en grupp.")
![Menyn för en flikgrupp i Nora med de tre vyerna, ”Byt namn på grupp”, ”Dela upp grupp” och ”Stäng grupp och flikar”](/screenshots/nora/desktop/group-menu.webp "Högerklicka på en grupps namn för att byta vy.")

## Använd flera konton

En ny flik kan använda vilken som helst av dina [profiler](/sv/nora/profiles/), så du kan ha två konton på samma webbplats bredvid varandra. Färgen vid flikens vänstra kant visar vilken profil den använder.

## Pausa flikar som du inte använder

Högerklicka på en flik och välj **Pausa flik** för att stänga sidan i den och frigöra minne. Fliken finns kvar i sidofältet. Välj **Återuppta flik** för att läsa in sidan igen.

## Kortkommandon

Använd Cmd på macOS och Ctrl på Linux och Windows.

| Kortkommando | Åtgärd |
| --- | --- |
| Cmd eller Ctrl + T | Öppna en ny flik i den aktuella vyn |
| Cmd eller Ctrl + Shift + T | Öppna den senast stängda fliken igen |
| Cmd eller Ctrl + W | Stäng fliken |
| Cmd eller Ctrl + F | Sök efter text på sidan |
| Cmd eller Ctrl + R | Läs in sidan igen |
| Cmd eller Ctrl + 1 till 8 | Gå till en flik, räknat uppifrån i sidofältet |
| Cmd eller Ctrl + 9 | Gå till den sista fliken |

## Få aviseringar

Nora visar aviseringar från webbplatser som har stöd för dem i webbläsare. Klicka på en avisering för att gå till dess flik. [Flöde](/sv/nora/feed/) kan också avisera dig om nya inlägg från konton du följer, så länge Nora körs.

## Använd vyerna på en surfplatta

Android- och iOS-apparna har samma grupper och vyer på stora skärmar, till exempel surfplattor. Skapa en grupp med **Ny grupp** i sidofältet och håll fingret på en flik för att flytta den till en annan grupp.

Som standard byter Nora till den här layouten när det finns tillräckligt med plats. Om du vill ändra det öppnar du **Inställningar → Utseende → Skrivbordslayout** och väljer **Alltid** eller **Aldrig**.
