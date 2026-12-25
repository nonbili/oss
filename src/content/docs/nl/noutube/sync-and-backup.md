---
title: Synchronisatie en back-up
description: Wat NouTube tussen apparaten synchroniseert, wat op je apparaat blijft en hoe je een back-up van je instellingen maakt en terugzet.
sidebar:
  order: 8.5
---
Sla gratis een back-upbestand op, of synchroniseer je apparaten met het optionele betaalde abonnement van NouTube. Je logins worden in geen van beide gevallen meegenomen, dus op een nieuw apparaat moet je opnieuw inloggen op je accounts.

## Wat er wordt meegenomen

Een back-up bestaat uit twee bestanden, één voor je bibliotheek en één voor je instellingen.

| | Back-up | Synchronisatie |
| --- | --- | --- |
| Bibliotheek en mappen | Bibliotheekbestand | Ja |
| Instellingen | Instellingenbestand | Ja |
| Eigen stijlen en scripts | Instellingenbestand | Ja |
| Blokkeerlijst | Instellingenbestand | Nee |
| Kijkgeschiedenis | Nee | Nee |
| Wachtrij | Nee | Nee |
| Gedownloade bestanden en downloadmap | Nee | Nee |
| Gebruikersnaam en wachtwoord van de proxy | Nee | Nee |

De kanalen in **Feeds** komen uit je bibliotheek en gaan dus mee.

## Een back-up maken

**Instellingen → Import en export**:

- **Bladwijzers exporteren naar een CSV-bestand** slaat je bibliotheek met de mappen op.
- **Instellingen exporteren** slaat je instellingen, blokkeerlijst, stijlen en scripts op in een JSON-bestand.

![Pagina voor import en export in NouTube met drie importopties en twee exportopties](/screenshots/noutube/sync-and-backup/import-export.webp "Exporteer beide bestanden om je bibliotheek en instellingen te bewaren.")

## Een back-up terugzetten

Gebruik op dezelfde pagina de optie die bij het bestand past:

- **Een lijst met links importeren** is voor het CSV-bestand. De items worden aan je bibliotheek **toegevoegd**.
- **Instellingen importeren** is voor het JSON-bestand. Je huidige instellingen, blokkeerlijst, stijlen en scripts worden **vervangen**.

NouTube waarschuwt je als het bestand eigen scripts bevat die aanstaan. Importeer alleen bestanden die je vertrouwt.

Zie [Je YouTube-abonnementen overzetten](/nl/noutube/library/#je-youtube-abonnementen-overzetten) om abonnementen en afspeellijsten uit een Google-account over te nemen.

## Je apparaten synchroniseren

Open **Instellingen → Synchronisatie** en log in met een NouTube-account. **Huidig abonnement** laat zien of synchronisatie bij je abonnement hoort. Log daarna op je andere apparaten in met hetzelfde account. Tik op **Login NouTube** om in te loggen. Dit is een NouTube-account, niet je Google-account.

Wijzigingen van al je apparaten worden samengevoegd. Als twee apparaten hetzelfde wijzigen, houdt NouTube de wijziging aan die al is gesynchroniseerd en slaat het een kopie op van de versie van dit apparaat. Je kunt die kopie terugzetten vanaf de pagina **Synchronisatie**.

## Overstappen naar een ander synchronisatieaccount

Als dit apparaat gegevens van een ander NouTube-account bevat, wordt de synchronisatie gepauzeerd totdat je kiest:

- **Gegevens van dit account gebruiken:** Vervangt wat er op dit apparaat staat.
- **Dit apparaat samenvoegen met account:** Voegt aan het account toe wat alleen op dit apparaat staat.

Wat je ook kiest, NouTube bewaart eerst een back-up van dit apparaat. Tik op **Gegevens van vóór de overstap exporteren** om die als bestanden op te slaan.

Lees het [privacybeleid](https://inks.page/p/privacy) om te zien hoe NouTube met je gegevens omgaat.
