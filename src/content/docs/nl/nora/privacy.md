---
title: Privacy en blokkering
description: Advertenties en trackers blokkeren, links opschonen, WebRTC-lekken voorkomen en een proxy instellen in Nora.
sidebar:
  order: 3.7
---
Nora blokkeert standaard advertenties en trackers, schoont links op en voorkomt IP-lekken via WebRTC. Een proxy gebruiken is optioneel.

## Advertenties en trackers blokkeren

**Netwerkblokkeerlijst inschakelen** in **Instellingen → Voorkeuren** blokkeert verzoeken aan bekende advertentie- en trackingservers. De optie gebruikt EasyList, EasyPrivacy en de lijsten van Brave, en staat standaard aan. Tik op **Blokkeerlijst bijwerken** om de nieuwste regels op te halen.

Als een pagina niet werkt, zet je **Advertenties blokkeren op deze site** uit in het **⋮**-menu ervan. Op desktop staat dit in het menu van het tabblad. Op andere sites blijft de blokkering aan.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Voorkeuren</h2>
    <p class="screenshot-card__body">
      De instellingen voor de blokkeerlijst, WebRTC en de proxy staan onderaan de pagina.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="Voorkeuren in Nora met ‘Netwerkblokkeerlijst inschakelen’ en ‘IP-lekken via WebRTC voorkomen’ aan en ‘Proxy inschakelen’ uit" />
    </div>
  </figure>
</div>

## Tracking uit links verwijderen

Nora verwijdert trackingparameters zoals `fbclid`, `igsh` en `utm_source` wanneer je een link opent, deelt of kopieert. Je hoeft hiervoor niets aan te zetten.

## WebRTC-lekken voorkomen

Sites kunnen via WebRTC, de techniek achter gesprekken in de browser, je echte IP-adres achterhalen, zelfs als je een proxy of VPN gebruikt. **IP-lekken via WebRTC voorkomen** voorkomt dit en staat standaard aan.

De meeste gesprekken blijven werken. Komt een gesprek niet tot stand, zet de instelling dan uit in **Instellingen → Voorkeuren** en laad de pagina opnieuw.

## Een proxy gebruiken

Zet op Android en iOS **Proxy inschakelen** aan in **Instellingen → Voorkeuren** en vul de gegevens van een HTTP- of SOCKS-proxy in. De proxy geldt voor de sites die je opent en voor Feed. De desktopapp heeft deze instelling niet.

- De gebruikersnaam en het wachtwoord blijven op je apparaat. Ze worden niet meegenomen in back-ups of synchronisatie.
- Op Android kunnen andere apps op je apparaat de proxyverbinding gebruiken zolang er een gebruikersnaam en wachtwoord zijn ingesteld.
- iOS 16 ondersteunt alleen een HTTP-proxy, en alleen voor Feed. Voor al het andere is iOS 17 of nieuwer nodig.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Proxy</h2>
    <p class="screenshot-card__body">
      Vul een host en poort in. Een gebruikersnaam en wachtwoord zijn optioneel.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="De proxy-instellingen van Nora met de typen HTTP en SOCKS en velden voor host, poort, gebruikersnaam en wachtwoord" />
    </div>
  </figure>
</div>

## Sitegegevens wissen

Wil je op één site uitloggen en de gegevens ervan verwijderen, open de site dan en kies **⋮ → Hulpmiddelen → Sitegegevens → Sitegegevens wissen**. Dit geldt alleen voor het huidige profiel. Zie [Profielen en accounts](/nl/nora/profiles/) om een heel profiel te wissen.
