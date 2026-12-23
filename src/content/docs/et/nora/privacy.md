---
title: Privaatsus ja blokeerimine
description: Reklaamide ja jälgijate blokeerimine, linkide puhastamine, kaitse WebRTC lekete eest ja proksiserveri seadistused Noras.
sidebar:
  order: 3.7
---
Nora blokeerib vaikimisi reklaame ja jälgijaid, puhastab linke ning takistab IP-aadressi lekkimist WebRTC kaudu. Proksiserveri kasutamine on valikuline.

## Reklaamide ja jälgijate blokeerimine

**Kasuta võrguühenduste keeluloendit** jaotises **Seadistused → Eelistused** blokeerib päringud teadaolevatesse reklaami- ja jälgimisserveritesse. See kasutab EasyListi, EasyPrivacy ja Brave'i loendeid ning on vaikimisi sisse lülitatud. Uusimate reeglite hankimiseks puuduta **Uuenda võrguühenduste keeluloend**.

Kui mõni leht ei tööta, lülita selle **⋮**-menüüs välja **Blokeeri selle saidi reklaamid**. Töölaual on see vahekaardi menüüs. Teistel saitidel jääb blokeerimine sisse lülitatuks.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Eelistused</h2>
    <p class="screenshot-card__body">
      Keeluloendi, WebRTC ja proksiserveri seadistused on lehe lõpus.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="Nora eelistused, kus „Kasuta võrguühenduste keeluloendit“ ja „Väldi IP-aadressi lekkimist WebRTC kaudu“ on sisse lülitatud ning „Kasuta proksiserverit“ on välja lülitatud" />
    </div>
  </figure>
</div>

## Jälgimise eemaldamine linkidest

Nora eemaldab lingi avamisel, jagamisel või kopeerimisel jälgimisparameetrid, nagu `fbclid`, `igsh` ja `utm_source`. Sa ei pea midagi sisse lülitama.

## WebRTC lekete vältimine

Saidid saavad WebRTC ehk brauserikõnede aluseks oleva tehnoloogia abil teada sinu tegeliku IP-aadressi isegi siis, kui kasutad proksiserverit või VPN-i. **Väldi IP-aadressi lekkimist WebRTC kaudu** takistab seda ja on vaikimisi sisse lülitatud.

Enamik kõnesid töötab endiselt. Kui mõni kõne ei ühendu, lülita see seadistus jaotises **Seadistused → Eelistused** välja ja laadi leht uuesti.

## Proksiserveri kasutamine

Androidis ja iOS-is lülita jaotises **Seadistused → Eelistused** sisse **Kasuta proksiserverit** ja sisesta HTTP- või SOCKS-proksiserveri andmed. See kehtib avatavatele saitidele ja voole. Töölauarakenduses seda seadistust pole.

- Kasutajanimi ja salasõna jäävad sinu seadmesse. Neid ei lisata varukoopiatesse ega sünkroonita.
- Androidis saavad teised sinu seadme rakendused proksiühendust kasutada, kui kasutajanimi ja salasõna on määratud.
- iOS 16 toetab ainult HTTP-proksiserverit ja ainult voo jaoks. Kõik muu nõuab iOS 17 või uuemat versiooni.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Proksiserver</h2>
    <p class="screenshot-card__body">
      Sisesta aadress ja port. Kasutajanimi ja salasõna on valikulised.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="Nora proksiserveri seadistused HTTP- ja SOCKS-tüübiga ning aadressi, pordi, kasutajanime ja salasõna väljadega" />
    </div>
  </figure>
</div>

## Saidi andmete kustutamine

Et ühelt saidilt välja logida ja selle andmed eemaldada, ava sait ja vali **⋮ → Tarvikud → Saidi andmed → Eemalda saidi andmed**. See mõjutab ainult praegust profiili. Terve profiili tühjendamise kohta loe lehelt [Profiilid ja kontod](/et/nora/profiles/).
