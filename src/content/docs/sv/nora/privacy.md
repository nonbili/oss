---
title: Integritet och blockering
description: Blockering av annonser och spårare, länkrensning, skydd mot WebRTC-läckor och proxyinställningar i Nora.
sidebar:
  order: 3.7
---
Nora blockerar annonser och spårare, rensar länkar och förhindrar IP-läckor via WebRTC som standard. Du kan även använda en proxy om du vill.

## Blockera annonser och spårare

**Aktivera blockeringslista för nätverk** i **Inställningar → Preferenser** blockerar förfrågningar till kända annons- och spårningsservrar. Funktionen använder EasyList, EasyPrivacy och Braves listor och är på som standard. Tryck på **Uppdatera blockeringslista** för att hämta de senaste reglerna.

Om en sida inte fungerar stänger du av **Blockera annonser på den här webbplatsen** i dess **⋮**-meny. På datorn finns alternativet i flikens meny. Blockeringen är fortfarande på för andra webbplatser.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Preferenser</h2>
    <p class="screenshot-card__body">
      Inställningarna för blockeringslista, WebRTC och proxy finns längst ned på sidan.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="Preferenser i Nora med ”Aktivera blockeringslista för nätverk” och ”Förhindra IP-läckor via WebRTC” på och ”Aktivera proxy” av" />
    </div>
  </figure>
</div>

## Ta bort spårning från länkar

Nora tar bort spårningsparametrar som `fbclid`, `igsh` och `utm_source` när du öppnar, delar eller kopierar en länk. Du behöver inte slå på något.

## Förhindra WebRTC-läckor

Webbplatser kan använda WebRTC, tekniken bakom samtal i webbläsaren, för att ta reda på din riktiga IP-adress även när du använder en proxy eller ett VPN. **Förhindra IP-läckor via WebRTC** stoppar detta och är på som standard.

De flesta samtal fungerar ändå. Om ett samtal inte kopplas upp stänger du av inställningen i **Inställningar → Preferenser** och läser in sidan igen.

## Använd en proxy

På Android och iOS slår du på **Aktivera proxy** i **Inställningar → Preferenser** och anger uppgifterna för en HTTP- eller SOCKS-proxy. Den gäller för webbplatserna du öppnar och för Flöde. Datorappen har inte den här inställningen.

- Användarnamnet och lösenordet stannar på din enhet. De ingår inte i säkerhetskopior eller synkronisering.
- På Android kan andra appar på enheten använda proxyanslutningen medan ett användarnamn och lösenord är angivna.
- iOS 16 stöder bara en HTTP-proxy, och bara för Flöde. Allt annat kräver iOS 17 eller senare.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Proxy</h2>
    <p class="screenshot-card__body">
      Ange värd och port. Användarnamn och lösenord är valfria.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="Noras proxyinställningar med typerna HTTP och SOCKS och fält för värd, port, användarnamn och lösenord" />
    </div>
  </figure>
</div>

## Rensa webbplatsdata

Om du vill logga ut från en enda webbplats och ta bort dess data öppnar du den och väljer **⋮ → Verktyg → Webbplatsdata → Rensa webbplatsdata**. Det påverkar bara den aktuella profilen. Se [Profiler och konton](/sv/nora/profiles/) för hur du rensar en hel profil.
