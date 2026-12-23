---
title: Privātums un bloķēšana
description: Reklāmu un izsekotāju bloķēšana, saišu tīrīšana, aizsardzība pret WebRTC noplūdēm un starpniekservera iestatījumi lietotnē Nora.
sidebar:
  order: 3.7
---
Nora pēc noklusējuma bloķē reklāmas un izsekotājus, tīra saites un novērš IP adreses noplūdi caur WebRTC. Starpniekserveri varat izmantot pēc izvēles.

## Reklāmu un izsekotāju bloķēšana

**Iespējot tīkla bloķēšanas sarakstu** sadaļā **Iestatījumi → Preferences** bloķē pieprasījumus zināmiem reklāmu un izsekošanas serveriem. Tiek izmantoti EasyList, EasyPrivacy un Brave saraksti, un pēc noklusējuma šī opcija ir ieslēgta. Lai iegūtu jaunākās kārtulas, pieskarieties **Atjaunināt bloķēšanas sarakstu**.

Ja lapa nedarbojas, tās **⋮** izvēlnē izslēdziet **Bloķēt reklāmas šajā vietnē**. Datorā šī opcija ir cilnes izvēlnē. Citās vietnēs bloķēšana paliek ieslēgta.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Preferences</h2>
    <p class="screenshot-card__body">
      Bloķēšanas saraksta, WebRTC un starpniekservera iestatījumi ir lapas beigās.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="Nora sadaļa “Preferences”, kur “Iespējot tīkla bloķēšanas sarakstu” un “Novērst IP adreses noplūdi caur WebRTC” ir ieslēgti, bet “Iespējot starpniekserveri” ir izslēgts" />
    </div>
  </figure>
</div>

## Izsekošanas noņemšana no saitēm

Kad atverat, kopīgojat vai kopējat saiti, Nora noņem izsekošanas parametrus, piemēram, `fbclid`, `igsh` un `utm_source`. Jums nekas nav jāieslēdz.

## WebRTC noplūžu novēršana

Vietnes var izmantot WebRTC, tehnoloģiju, kas nodrošina zvanus pārlūkā, lai uzzinātu jūsu īsto IP adresi pat tad, ja lietojat starpniekserveri vai VPN. **Novērst IP adreses noplūdi caur WebRTC** to novērš un pēc noklusējuma ir ieslēgts.

Vairums zvanu joprojām darbojas. Ja kāds zvans neizveido savienojumu, izslēdziet šo iestatījumu sadaļā **Iestatījumi → Preferences** un ielādējiet lapu vēlreiz.

## Starpniekservera izmantošana

Android un iOS ierīcēs ieslēdziet **Iespējot starpniekserveri** sadaļā **Iestatījumi → Preferences** un ievadiet HTTP vai SOCKS starpniekservera datus. Tas attiecas uz vietnēm, kuras atverat, un uz plūsmu. Datora lietotnē šāda iestatījuma nav.

- Lietotājvārds un parole paliek jūsu ierīcē. Tie netiek iekļauti rezerves kopijās vai sinhronizācijā.
- Android ierīcēs citas lietotnes jūsu ierīcē var izmantot starpniekservera savienojumu, kamēr ir iestatīts lietotājvārds un parole.
- iOS 16 atbalsta tikai HTTP starpniekserveri un tikai plūsmai. Visam pārējam ir nepieciešama iOS 17 vai jaunāka versija.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Starpniekserveris</h2>
    <p class="screenshot-card__body">
      Ievadiet adresi un portu. Lietotājvārds un parole nav obligāti.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="Nora starpniekservera iestatījumi ar HTTP un SOCKS veidu un adreses, porta, lietotājvārda un paroles laukiem" />
    </div>
  </figure>
</div>

## Vietnes datu notīrīšana

Lai izrakstītos no vienas vietnes un noņemtu tās datus, atveriet to un izvēlieties **⋮ → Rīki → Vietnes dati → Notīrīt vietnes datus**. Tas ietekmē tikai pašreizējo profilu. Kā notīrīt visu profilu, lasiet lapā [Profili un konti](/lv/nora/profiles/).
