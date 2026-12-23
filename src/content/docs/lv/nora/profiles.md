---
title: Profili un konti
description: Izmantojiet vairākus kontus vienā vietnē ar Nora profiliem, atsevišķas sesijas katrai vietnei un pārlūkojiet bez pierakstīšanās.
sidebar:
  order: 3.6
---
Profilam ir savas sīkdatnes un vietņu dati. Pierakstieties vienā kontā vienā profilā un citā kontā otrā profilā, un abi paliks pierakstīti. Varat arī atstāt profilu bez pierakstīšanās.

## Profila pievienošana

Atveriet **Iestatījumi → Profili un sesijas** un pieskarieties **+**. Piešķiriet profilam nosaukumu un krāsu, lai varētu atšķirt tā cilnes.

**⋮** izvēlnē blakus katram profilam ir šādas darbības:

- **Rediģēt:** Mainiet nosaukumu vai krāsu.
- **Eksportēt profila sīkdatnes:** Saglabājiet profila sīkdatnes failā. Failā var būt pieteikšanās sesijas, tāpēc nevienam to nedodiet.
- **Notīrīt datus:** Izrakstieties no visām vietnēm šajā profilā un aizveriet tā cilnes.
- **Dzēst:** Noņemiet profilu, tā datus un cilnes. Profilu Default nevar izdzēst.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Profili un sesijas</h2>
    <p class="screenshot-card__body">
      Jūsu profili, zem tiem sesiju iestatījumi.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="Nora iestatījumi “Profili un sesijas” ar četriem profiliem, “Viens profils katrai vietnei” un “Paslēpt pieteikšanās uzvednes”" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Izvēlieties profilu</h2>
    <p class="screenshot-card__body">
      Jaunas cilnes augšdaļā izvēlieties profilu un pēc tam atveriet vietni.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="Nora jaunas cilnes lapa ar profiliem Automātisks, Default, Work un Personal virs vietņu saraksta" />
    </div>
  </figure>
</div>

## Cilnes profila izvēle

- **Jauna cilne:** Pirms vietnes atvēršanas lapas augšdaļā izvēlieties profilu.
- **Jau atvērta cilne:** **⋮** izvēlnē izvēlieties **Atkārtoti atvērt profilā**. Datorā šī opcija ir cilnes izvēlnē.
- **Saite lapā:** Turiet nospiestu saiti un izvēlieties **Atvērt profilā**.

Saites, kuras atverat no cilnes, paliek šīs cilnes profilā.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Atkārtoti atvērt profilā</h2>
    <p class="screenshot-card__body">
      Pārslēdziet pašreizējo lapu uz citu kontu.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="Nora logs “Atkārtoti atvērt cilni profilā” Bluesky lapai, kurā atlasīts Default" />
    </div>
  </figure>
</div>

## Automātiska visu vietņu nošķiršana

Ieslēdziet **Viens profils katrai vietnei** sadaļā **Iestatījumi → Profili un sesijas**, lai katrai vietnei būtu sava sesija un profili nebūtu jāveido pašam. Pēc noklusējuma tas ir izslēgts.

Jaunām cilnēm tad tiek izmantots **Automātisks**. No vietnes atvērta saite paliek šīs vietnes sesijā, pat ja tā ved uz citu vietni. Jebkurai cilnei joprojām varat izvēlēties kādu no saviem profiliem.

Pieskarieties **Pārvaldīt automātiskos profilus**, lai redzētu šīs sesijas un izdzēstu tās, kuras vairs nav vajadzīgas. Izdzēšot sesiju, jūs tiekat izrakstīts no attiecīgās vietnes.

## Pārlūkošana bez pierakstīšanās

Ieslēdziet **Paslēpt pieteikšanās uzvednes** sadaļā **Iestatījumi → Profili un sesijas**. Nora pievieno profilu Anonymous, kas paslēpj pierakstīšanās un atvēršanas lietotnē uzvednes vietnēs Facebook, Instagram, Threads, Tumblr un X. Pārējie jūsu profili nemainās.

Šajā profilā Instagram tiek atvērts kā datora vietne, lai varat turpināt ritināt publiska konta ierakstus un tos atskaņot. Ja kāda vietne šādi nedarbojas labi, tās **⋮** izvēlnē izslēdziet **Paslēpt pieteikšanās uzvednes šajā vietnē**.

Lai atrastu publiskus ierakstus, atveriet **⋮ → Rīki → Meklēšana** un izmantojiet **Meklēt publiskos ierakstus**. Meklēšana notiek vienā tīklā vienlaikus, izmantojot DuckDuckGo.

Šis režīms paslēpj uzvednes. Tas nepaslēpj jūsu IP adresi un neatver privātus kontus.

## Pierakstīšanās ar sīkdatni

Dažas vietnes neļauj pierakstīties lietotnē. Tādā gadījumā nokopējiet savu sesiju no datora pārlūka:

1. Datorā pierakstieties vietnē. Pēc tam no pārlūka izstrādātāja rīkiem nokopējiet lapas pieprasījuma `Cookie` galveni vai ar pārlūka paplašinājumu eksportējiet `cookies.txt` failu.
2. Lietotnē Nora atveriet to pašu vietni cilnē.
3. Atveriet **⋮ → Rīki → Vietnes dati** un pieskarieties **Injicēt sīkdatni**.
4. Izvēlieties profilu un pēc tam ielīmējiet galveni vai importējiet failu.

Ikviens, kam ir šīs sīkdatnes, var izmantot jūsu kontu. Nekopīgojiet tās un, kad esat pabeidzis, izdzēsiet kopijas.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Vietnes dati</h2>
    <p class="screenshot-card__body">
      Eksportējiet, injicējiet vai notīriet atvērtās vietnes sīkdatnes.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="Nora vietnes datu rīki ar pogām “Eksportēt cookies.txt”, “Injicēt sīkdatni” un “Notīrīt vietnes datus”" />
    </div>
  </figure>
</div>
