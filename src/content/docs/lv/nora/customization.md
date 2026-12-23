---
title: Pielāgoti stili un skripti
description: Paslēpiet sociālo tīklu vietņu daļas un pievienojiet savu CSS un JavaScript lietotnē Nora.
sidebar:
  order: 8
---
Lietotnē Nora ir slēdži, ar kuriem paslēpt biežākos traucēkļus. Varat arī jebkurai vietnei pievienot savu CSS un JavaScript.

## Iebūvēto opciju izmantošana

Atveriet **Iestatījumi → Pakalpojumi**. Vietnes opcijas ir redzamas zem tās nosaukuma:

- **Facebook:** Paslēpiet plūsmu.
- **Reddit:** Paslēpiet spēļu ierakstus vai Android un iOS ierīcēs atveriet veco Reddit.
- **X:** Paslēpiet sākuma hronikas cilnes, Grok, ieteikumus vai reakciju skaitu. Varat arī sākt ar **Seko** un vispirms rādīt jaunākos meklēšanas rezultātus.

Pēc Nora instalēšanas ir ieslēgts tikai **Paslēpt X (Twitter) apakšējo navigācijas joslu, kad ritina**. Šeit varat arī izslēgt vietni, lai to noņemtu no jaunas cilnes lapas.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Pakalpojumi</h2>
    <p class="screenshot-card__body">
      Katras vietnes opcijas. Visvairāk to ir vietnei X.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/services.webp" width="1080" height="2220" alt="Nora pakalpojumu iestatījumi ar X slēdžiem, tostarp “Paslēpt X (Twitter) Grok saskarni” un “Paslēpt X (Twitter) reakciju skaitu”" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Lietotāja stili un skripti</h2>
    <p class="screenshot-card__body">
      Ieslēdziet vai izslēdziet savus stilus un skriptus.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/styles.webp" width="1080" height="2220" alt="Nora lapa “Lietotāja stili un skripti” ar pielāgotu stilu un skriptu piemēriem, katram savs slēdzis" />
    </div>
  </figure>
</div>

## Stila pievienošana

1. Atveriet **Iestatījumi → Lietotāja stili un skripti** un pieskarieties **Pievienot stilu**.
2. Ievadiet nosaukumu un laukā **Resursdatoru šabloni** norādiet vietnes, kurām stils paredzēts.
3. Uzrakstiet savu CSS vai izvēlieties **Ievietot CSS**, lai ielādētu failu.
4. Pieskarieties **Priekšskatīt**, lai izmēģinātu stilu pašreizējā cilnē, un pēc tam saglabājiet.

Piemēram, šis paslēpj attēlus X ierakstos:

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Rediģēt pielāgoto stilu</h2>
    <p class="screenshot-card__body">
      Izvēlieties vietnes, izlaidiet dažas lapas un priekšskatiet rezultātu.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/style-editor.webp" width="1080" height="2220" alt="Nora pielāgoto stilu redaktors ar nosaukuma, resursdatoru šablonu, izslēgto ceļu un CSS laukiem" />
    </div>
  </figure>
</div>

## Izvēlieties, kur tas darbojas

Vairākus ierakstus atdaliet ar komatiem.

| **Resursdatoru šabloni** | Atbilst |
| --- | --- |
| `reddit.com` | `reddit.com`. Stili atbilst arī `www.reddit.com`, bet skripti ne. |
| `*.reddit.com` | Katrs apakšdomēns, piemēram, `www.reddit.com` un `old.reddit.com` |

Lai šajās vietnēs izlaistu dažas lapas, izmantojiet **Izslēgtie ceļi**. Nora salīdzina katru ierakstu ar visu adreses ceļu un vaicājumu, un `*` atbilst jebkam:

| **Izslēgtie ceļi** | Izlaiž |
| --- | --- |
| `/groups/*` | Katru lapu zem `/groups/` |
| `*search_results*` | Jebkuru lapu, kuras ceļā vai vaicājumā ir `search_results` |

## Skripta pievienošana

Tajā pašā lapā pieskarieties **Pievienot skriptu**. Skripts tiek palaists vienu reizi ikreiz, kad tiek ielādēta atbilstoša lapa. Lai to izmēģinātu pašreizējā cilnē, pieskarieties **Palaist**.

**Piespraust rīkjoslai** atbilstošajās vietnēs pievieno rīkjoslai skripta pogu, lai varat to palaist, kad nepieciešams.

Varat arī importēt lietotājskripta failu. Nora nolasa tā nosaukumu, `@match` un `@include` vietnes un izņēmumus. No `@match` tiek izmantota tikai vietnes daļa, nevis ceļš. Nora nenodrošina `GM_` funkcijas, kas vajadzīgas dažiem lietotājskriptiem, tāpēc šādi skripti var nedarboties.

Ja skripts turpina darboties, kamēr pārvietojaties pa vietni, tas var izsaukt `noraUserScript.isExcluded()`, lai pārbaudītu, vai pašreizējā lapā jāaptur darbība.

Skripts var lasīt un mainīt visu vietnēs, kurām tas atbilst, arī jūsu kontu tajās. Pievienojiet tikai skriptus, kuriem uzticaties.

## Ja kaut kas vairs nedarbojas

Vietnes bieži mainās, un tad stils vai skripts var pārstāt darboties. Lai atrastu cēloni, izslēdziet savus stilus un skriptus pa vienam. Visvieglāk ir salabot īsas kārtulas, kas paredzētas vienai vietnei.
