---
title: Pielāgoti stili un skripti
description: Pievienojiet savu CSS un JavaScript vietnēm YouTube un YouTube Music lietotnē NouTube.
sidebar:
  order: 8
---
Lietotnē NouTube ir slēdži, ar kuriem paslēpt Shorts, komentārus un citas YouTube daļas. Par tiem lasiet lapā [Atskaņošana un skatīšanās bez traucēkļiem](/lv/noutube/playback/). Visam pārējam varat pievienot savu CSS un JavaScript sadaļā **Iestatījumi → Lietotāja stili un skripti**.

## Stila pievienošana

1. Pieskarieties **Pievienot stilu** un ievadiet nosaukumu.
2. Uzrakstiet savu CSS vai pieskarieties mapes pogai, lai ielādētu failu.
3. Pieskarieties **Saglabāt**.

Piemēram, šis padara video sīktēlus pelēkus:

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

Stili darbojas gan YouTube, gan YouTube Music. YouTube tālruņos un datoros izmanto atšķirīgas lapas, tāpēc vienai versijai rakstīts stils otrā var nedarboties.

## Skripta pievienošana

1. Pieskarieties **Pievienot skriptu** un ievadiet nosaukumu.
2. Uzrakstiet savu JavaScript vai pieskarieties mapes pogai, lai ielādētu failu.
3. Pieskarieties **Palaist**, lai izmēģinātu skriptu pašreizējā lapā, un pēc tam pieskarieties **Saglabāt**.

Piemēram, šis ritina atpakaļ uz lapas sākumu:

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

Katram skriptam ir divas opcijas:

- **Piespraust rīkjoslai:** Pievienojiet rīkjoslai pogu, lai varat palaist skriptu, kad nepieciešams. Ja piespraužat vairākus skriptus, poga atver sarakstu.
- **Palaist dokumenta sākumā:** Palaidiet skriptu, pirms tiek izveidota lapa. Izmantojiet to skriptiem, kuriem kaut kas jāmaina, pirms ielādējas YouTube. Datorā šī opcija vēl nav pieejama.

Ieslēgtie skripti, arī piespraustie, tiek palaisti arī katru reizi, kad tiek ielādēta lapa. Pārejot no viena video uz citu, jauna lapa parasti netiek ielādēta, tāpēc skripts netiek palaists vēlreiz.

![NouTube pielāgoto stilu redaktors ar stilu “Gray thumbnails”](/screenshots/noutube/customization/style-editor.webp "Stilam vajag tikai nosaukumu un nedaudz CSS.")
![NouTube pielāgoto skriptu redaktors ar rīkjoslai piespraustu skriptu “Back to top”](/screenshots/noutube/customization/script-editor.webp "Pirms saglabāšanas izmēģiniet skriptu ar “Palaist”.")

## Lietotājskripta importēšana

Kad ielādējat lietotājskripta failu, NouTube nolasa tā nosaukumu un to, kad tas jāpalaiž. `@match` kārtulas tiek ignorētas, tāpēc skripts darbojas gan YouTube, gan YouTube Music. NouTube nenodrošina `GM_` funkcijas, kas vajadzīgas dažiem lietotājskriptiem, tāpēc šādi skripti var nedarboties.

Skripts var lasīt un mainīt visu vietnē YouTube, arī jūsu kontu, ja esat pierakstījies. Pievienojiet tikai skriptus, kuriem uzticaties.

## Stilu un skriptu rezerves kopija

**Eksportēt iestatījumus** sadaļā **Iestatījumi → Importēšana un eksportēšana** saglabā jūsu stilus un skriptus kopā ar iestatījumiem. Skatiet lapu [Sinhronizācija un rezerves kopijas](/lv/noutube/sync-and-backup/).

## Ja kaut kas vairs nedarbojas

YouTube bieži mainās, un tad stils vai skripts var pārstāt darboties. Lai atrastu cēloni, ar slēdžiem sadaļā **Lietotāja stili un skripti** izslēdziet tos pa vienam. Visvieglāk ir salabot īsas kārtulas.
