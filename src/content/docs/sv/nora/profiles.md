---
title: Profiler och konton
description: Använd flera konton på samma webbplats med Noras profiler, håll sessioner åtskilda per webbplats och surfa utan att logga in.
sidebar:
  order: 3.6
---
En profil har egna kakor och egen webbplatsdata. Logga in på ett konto i en profil och på ett annat konto i en andra profil, så förblir båda inloggade. Du kan också ha en profil utloggad.

## Lägg till en profil

Öppna **Inställningar → Profiler och sessioner** och tryck på **+**. Ge profilen ett namn och en färg så att du kan skilja dess flikar från andra.

**⋮**-menyn bredvid varje profil har de här åtgärderna:

- **Redigera:** Ändra namn eller färg.
- **Exportera profilens kakor:** Spara profilens kakor som en fil. Filen kan innehålla inloggade sessioner, så dela den inte.
- **Rensa data:** Logga ut överallt i den här profilen och stäng dess flikar.
- **Radera:** Ta bort profilen, dess data och dess flikar. Profilen Default kan inte raderas.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Profiler och sessioner</h2>
    <p class="screenshot-card__body">
      Dina profiler, med sessionsinställningarna under.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="Noras inställningar ”Profiler och sessioner” med fyra profiler, ”En profil per webbplats” och ”Dölj inloggningsuppmaningar”" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Välj en profil</h2>
    <p class="screenshot-card__body">
      Välj en profil högst upp i en ny flik och öppna sedan en webbplats.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="Noras sida Ny flik med profilerna Auto, Default, Work och Personal ovanför listan med webbplatser" />
    </div>
  </figure>
</div>

## Välj profil för en flik

- **Ny flik:** Välj en profil högst upp på sidan innan du öppnar en webbplats.
- **Flik som redan är öppen:** Välj **Öppna igen i profil** i **⋮**-menyn. På datorn finns det i flikens meny.
- **Länk på en sida:** Håll fingret på länken och välj **Öppna i profil**.

Länkar som du öppnar från en flik stannar i den flikens profil.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Öppna igen i profil</h2>
    <p class="screenshot-card__body">
      Byt till ett annat konto på den aktuella sidan.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="Noras fönster ”Öppna fliken igen i profil” för en Bluesky-sida, med Default valt" />
    </div>
  </figure>
</div>

## Håll alla webbplatser åtskilda automatiskt

Slå på **En profil per webbplats** i **Inställningar → Profiler och sessioner** för att ge varje webbplats en egen session utan att skapa profiler själv. Det är avstängt som standard.

Nya flikar använder då **Auto**. En länk som du öppnar från en webbplats stannar i den webbplatsens session, även om den leder till en annan webbplats. Du kan fortfarande välja en av dina egna profiler för vilken flik som helst.

Tryck på **Hantera automatiska profiler** för att se de här sessionerna och radera dem du inte längre behöver. När du raderar en session loggas du ut från den webbplatsen.

## Surfa utan att logga in

Slå på **Dölj inloggningsuppmaningar** i **Inställningar → Profiler och sessioner**. Nora lägger till profilen Anonymous, som döljer uppmaningar om att logga in eller öppna i appen på Facebook, Instagram, Threads, Tumblr och X. Dina andra profiler ändras inte.

I den här profilen öppnas Instagram i datorversionen, så att du kan fortsätta skrolla bland ett offentligt kontos inlägg och spela upp dem. Om en webbplats inte fungerar bra så här stänger du av **Dölj inloggningsuppmaningar på den här webbplatsen** i dess **⋮**-meny.

För att hitta offentliga inlägg öppnar du **⋮ → Verktyg → Sök** och använder **Sök offentliga inlägg**. Den söker i ett nätverk i taget via DuckDuckGo.

Det här läget döljer uppmaningar. Det döljer inte din IP-adress och låser inte upp privata konton.

## Logga in med en kaka

Vissa webbplatser vägrar logga in dig inuti en app. Då kan du kopiera din session från en webbläsare på datorn:

1. Logga in på webbplatsen på en dator. Kopiera sedan sidförfrågans `Cookie`-header från webbläsarens utvecklarverktyg, eller exportera en `cookies.txt`-fil med ett webbläsartillägg.
2. Öppna samma webbplats i en flik i Nora.
3. Öppna **⋮ → Verktyg → Webbplatsdata** och tryck på **Lägg till kakor**.
4. Välj en profil och klistra sedan in headern eller importera filen.

Alla som har de här kakorna kan använda ditt konto. Dela dem inte, och radera kopiorna när du är klar.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Webbplatsdata</h2>
    <p class="screenshot-card__body">
      Exportera, lägg till eller rensa kakor för webbplatsen som är öppen.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="Noras verktyg för webbplatsdata med knapparna ”Exportera cookies.txt”, ”Lägg till kakor” och ”Rensa webbplatsdata”" />
    </div>
  </figure>
</div>
