---
title: Profiilid ja kontod
description: Kasuta Nora profiilide abil samal saidil mitut kontot, hoia saitide sessioonid lahus ja sirvi sisse logimata.
sidebar:
  order: 3.6
---
Profiilil on oma küpsised ja saidi andmed. Logi ühes profiilis sisse ühe kontoga ja teises profiilis teise kontoga ning mõlemad jäävad sisselogituks. Võid hoida profiili ka väljalogituna.

## Lisa profiil

Ava **Seadistused → Profiilid ja sessioonid** ja puuduta **+**. Anna profiilile nimi ja värv, et saaksid selle vahekaarte teistest eristada.

Iga profiili kõrval olevas **⋮**-menüüs on need toimingud:

- **Muuda:** Muuda nime või värvi.
- **Ekspordi profiili küpsised:** Salvesta profiili küpsised failina. Fail võib sisaldada sisselogimissessioone, seega ära jaga seda.
- **Kustuta andmed:** Logi selles profiilis kõikjalt välja ja sulge selle vahekaardid.
- **Kustuta:** Eemalda profiil, selle andmed ja vahekaardid. Profiili Default ei saa kustutada.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Profiilid ja sessioonid</h2>
    <p class="screenshot-card__body">
      Sinu profiilid ja nende all sessioonide seadistused.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="Nora seadistused „Profiilid ja sessioonid“ nelja profiiliga ning valikutega „Üks profiil saidi kohta“ ja „Peida sisselogimisviibad“" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Vali profiil</h2>
    <p class="screenshot-card__body">
      Vali uue vahekaardi ülaosas profiil ja ava seejärel sait.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="Nora uue vahekaardi leht, kus profiilid Automaatne, Default, Work ja Personal on saitide loendi kohal" />
    </div>
  </figure>
</div>

## Vali vahekaardi profiil

- **Uus vahekaart:** Vali enne saidi avamist lehe ülaosas profiil.
- **Juba avatud vahekaart:** Vali **⋮**-menüüst **Ava uuesti profiilis**. Töölaual on see vahekaardi menüüs.
- **Link lehel:** Vajuta lingile pikalt ja vali **Ava profiilis**.

Vahekaardilt avatud lingid jäävad selle vahekaardi profiili.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Ava uuesti profiilis</h2>
    <p class="screenshot-card__body">
      Vaheta praegusel lehel kontot.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="Nora aken „Ava vahekaart uuesti profiilis“ Bluesky lehe jaoks, valitud on Default" />
    </div>
  </figure>
</div>

## Hoia kõik saidid automaatselt lahus

Lülita jaotises **Seadistused → Profiilid ja sessioonid** sisse **Üks profiil saidi kohta**, et anda igale saidile oma sessioon ilma ise profiile loomata. Vaikimisi on see välja lülitatud.

Uutel vahekaartidel on siis kasutusel **Automaatne**. Saidilt avatud link jääb selle saidi sessiooni, isegi kui see viib teisele saidile. Endiselt saad igale vahekaardile valida mõne oma profiili.

Puuduta **Halda automaatseid profiile**, et näha neid sessioone ja kustutada need, mida sa enam ei vaja. Sessiooni kustutamine logib sind sellelt saidilt välja.

## Sirvi sisse logimata

Lülita jaotises **Seadistused → Profiilid ja sessioonid** sisse **Peida sisselogimisviibad**. Nora lisab profiili Anonymous, mis peidab sisselogimise ja rakenduses avamise viibad Facebookis, Instagramis, Threadsis, Tumblris ja X-is. Sinu teised profiilid ei muutu.

Selles profiilis avaneb Instagram töölauasaidina, et saaksid avaliku konto postitusi edasi kerida ja esitada. Kui mõni sait nii hästi ei tööta, lülita selle **⋮**-menüüs välja **Peida selle saidi sisselogimisviibad**.

Avalike postituste leidmiseks ava **⋮ → Tarvikud → Otsing** ja kasuta valikut **Otsi avalikke postitusi**. See otsib DuckDuckGo kaudu ühest võrgustikust korraga.

See režiim peidab viipasid. See ei peida sinu IP-aadressi ega ava privaatseid kontosid.

## Logi sisse küpsisega

Mõni sait keeldub sind rakenduses sisse logimast. Sel juhul kopeeri oma sessioon töölauabrauserist:

1. Logi arvutis saidile sisse. Seejärel kopeeri brauseri arendajatööriistadest lehe päringu `Cookie`-päis või ekspordi brauserilaienduse abil `cookies.txt`-fail.
2. Ava Noras sama sait vahekaardil.
3. Ava **⋮ → Tarvikud → Saidi andmed** ja puuduta **Sisesta küpsis**.
4. Vali profiil ja kleebi päis või impordi fail.

Igaüks, kellel need küpsised on, saab sinu kontot kasutada. Ära jaga neid ja kustuta koopiad, kui oled lõpetanud.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Saidi andmed</h2>
    <p class="screenshot-card__body">
      Ekspordi, sisesta või kustuta avatud saidi küpsiseid.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="Nora saidi andmete tööriistad nuppudega „Ekspordi cookies.txt“, „Sisesta küpsis“ ja „Eemalda saidi andmed“" />
    </div>
  </figure>
</div>
