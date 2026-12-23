---
title: Kohandatud stiilid ja skriptid
description: Peida sotsiaalvõrgustike saitide osi ning lisa Noras oma CSS-i ja JavaScripti.
sidebar:
  order: 8
---
Noral on lülitid tavaliste segajate peitmiseks. Lisaks saad igale saidile lisada oma CSS-i ja JavaScripti.

## Kasuta sisseehitatud valikuid

Ava **Seadistused → Teenused**. Saidi valikud on selle nime all:

- **Facebook:** Peida voog.
- **Reddit:** Peida mängupostitused või ava Androidis ja iOS-is vana Reddit.
- **X:** Peida avalehe ajajoone vahekaardid, Grok, soovitused või reageerimiste arvud. Samuti saad alustada vaatest **Järgitavad** ja näha uusimaid otsingutulemusi esimesena.

Nora paigaldamisel on sisse lülitatud ainult **Peida kerimisel X-i alumine navigeerimisriba**. Siin saad ka saidi välja lülitada, et eemaldada see uue vahekaardi lehelt.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Teenused</h2>
    <p class="screenshot-card__body">
      Iga saidi valikud. Kõige rohkem on neid X-il.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/services.webp" width="1080" height="2220" alt="Nora teenuste seadistused, kus on näha X-i lülitid, sealhulgas „Peida X-i Groki liides“ ja „Peida X-i reageerimiste arvud“" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Kasutajastiilid ja skriptid</h2>
    <p class="screenshot-card__body">
      Lülita oma stiile ja skripte sisse või välja.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/styles.webp" width="1080" height="2220" alt="Nora leht „Kasutajastiilid ja skriptid“ kohandatud stiilide ja skriptide näidetega, igaühel oma lüliti" />
    </div>
  </figure>
</div>

## Lisa stiil

1. Ava **Seadistused → Kasutajastiilid ja skriptid** ja puuduta **Lisa stiil**.
2. Sisesta nimi ja kirjuta väljale **Serverite mustrid** saidid, mille jaoks stiil on.
3. Kirjuta CSS või vali faili laadimiseks **Impordi CSS**.
4. Puuduta **Eelvaade**, et proovida stiili praegusel vahekaardil, ja seejärel salvesta.

Näiteks see peidab X-i postitustes olevad pildid:

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Muuda kohandatud stiili</h2>
    <p class="screenshot-card__body">
      Vali saidid, jäta mõned lehed vahele ja vaata tulemuse eelvaadet.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/style-editor.webp" width="1080" height="2220" alt="Nora kohandatud stiili redaktor nime, serverite mustrite, välistatud asukohtade ja CSS-i väljadega" />
    </div>
  </figure>
</div>

## Vali, kus see kehtib

Mitme kirje korral eralda need komadega.

| **Serverite mustrid** | Kehtib saitidel |
| --- | --- |
| `reddit.com` | `reddit.com`. Stiilid kehtivad ka saidil `www.reddit.com`, skriptid aga mitte. |
| `*.reddit.com` | Iga alamdomeen, näiteks `www.reddit.com` ja `old.reddit.com` |

Et nendel saitidel mõned lehed vahele jätta, kasuta välja **Välistatud asukohad**. Nora võrdleb iga kirjet aadressi kogu asukoha ja päringuosaga ning `*` tähistab mis tahes teksti:

| **Välistatud asukohad** | Jätab vahele |
| --- | --- |
| `/groups/*` | Iga lehe, mis on `/groups/` all |
| `*search_results*` | Iga lehe, mille asukohas või päringuosas on `search_results` |

## Lisa skript

Puuduta samal lehel **Lisa skript**. Skript käivitub ühe korra iga kord, kui sobiv leht laaditakse. Et proovida seda praegusel vahekaardil, puuduta **Käivita**.

**Kinnita tööriistaribale** lisab sobivatel saitidel tööriistaribale skripti nupu, et saaksid selle vajaduse korral käivitada.

Saad importida ka kasutajaskripti faili. Nora loeb sellest nime, `@match`- ja `@include`-saidid ning välistused. Väärtusest `@match` kasutatakse ainult saidi osa, mitte asukohta. Nora ei paku `GM_`-funktsioone, mida mõned kasutajaskriptid vajavad, seega ei pruugi need skriptid töötada.

Kui skript töötab edasi ka siis, kui saidil ringi liigud, saab see kutsuda välja funktsiooni `noraUserScript.isExcluded()`, et kontrollida, kas praegusel lehel tuleks peatuda.

Skript saab lugeda ja muuta kõike saitidel, kus see kehtib, sealhulgas sinu sealset kontot. Lisa ainult skripte, mida usaldad.

## Kui miski enam ei tööta

Saidid muutuvad sageli ja see võib stiili või skripti katki teha. Põhjuse leidmiseks lülita oma stiilid ja skriptid ükshaaval välja. Kõige lihtsam on parandada lühikesi reegleid, mis on mõeldud ühele saidile.
