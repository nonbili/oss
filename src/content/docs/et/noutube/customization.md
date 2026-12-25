---
title: Kohandatud stiilid ja skriptid
description: Lisa NouTube'is YouTube'ile ja YouTube Musicule oma CSS-i ja JavaScripti.
sidebar:
  order: 8
---
NouTube'il on lülitid Shortsi, kommentaaride ja muude YouTube'i osade peitmiseks. Nende kohta vaata lehte [Taasesitus ja häiringuvaba vaatamine](/et/noutube/playback/). Kõige muu jaoks saad lisada oma CSS-i ja JavaScripti jaotises **Seaded → Kasutaja stiilid ja skriptid**.

## Lisa stiil

1. Puuduta **Lisa stiil** ja sisesta nimi.
2. Kirjuta CSS või puuduta faili laadimiseks kaustanuppu.
3. Puuduta **Salvesta**.

Näiteks see muudab videote pisipildid halliks:

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

Stiilid kehtivad nii YouTube'is kui ka YouTube Musicus. YouTube kasutab telefonides ja arvutites erinevaid lehti, seega ei pruugi ühe jaoks kirjutatud stiil teises töötada.

## Lisa skript

1. Puuduta **Lisa skript** ja sisesta nimi.
2. Kirjuta JavaScript või puuduta faili laadimiseks kaustanuppu.
3. Puuduta **Käivita**, et proovida skripti praegusel lehel, ja seejärel **Salvesta**.

Näiteks see kerib tagasi lehe algusesse:

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

Igal skriptil on kaks valikut:

- **Kinnita tööriistaribale:** Lisa tööriistaribale nupp, et saaksid skripti vajaduse korral käivitada. Kui kinnitad mitu skripti, avab nupp loendi.
- **Käivita dokumendi alguses:** Käivita skript enne lehe ülesehitamist. Kasuta seda skriptide puhul, mis peavad midagi muutma enne YouTube'i laadimist. Töölaual pole see veel saadaval.

Sisselülitatud skriptid, ka kinnitatud, käivituvad lisaks iga kord, kui leht laaditakse. Ühelt videolt teisele liikudes uut lehte enamasti ei laadita, seega skript uuesti ei käivitu.

![NouTube'i kohandatud stiili redaktor stiiliga „Gray thumbnails“](/screenshots/noutube/customization/style-editor.webp "Stiil vajab ainult nime ja veidi CSS-i.")
![NouTube'i kohandatud skripti redaktor tööriistaribale kinnitatud skriptiga „Back to top“](/screenshots/noutube/customization/script-editor.webp "Proovi skripti enne salvestamist nupuga „Käivita“.")

## Impordi kasutajaskript

Kasutajaskripti faili laadimisel loeb NouTube sellest nime ja käivitamise aja. `@match`-reegleid see ei arvesta, seega töötab skript nii YouTube'is kui ka YouTube Musicus. NouTube ei paku `GM_`-funktsioone, mida mõned kasutajaskriptid vajavad, seega ei pruugi need skriptid töötada.

Skript saab lugeda ja muuta kõike YouTube'is, sealhulgas sinu kontot, kui oled sisse logitud. Lisa ainult skripte, mida usaldad.

## Varunda oma stiilid ja skriptid

**Ekspordi seaded** jaotises **Seaded → Import ja eksport** salvestab sinu stiilid ja skriptid koos seadetega. Vaata lehte [Sünkroonimine ja varundus](/et/noutube/sync-and-backup/).

## Kui miski enam ei tööta

YouTube muutub sageli ja see võib stiili või skripti katki teha. Põhjuse leidmiseks lülita need jaotises **Kasutaja stiilid ja skriptid** ükshaaval välja. Kõige lihtsam on parandada lühikesi reegleid.
