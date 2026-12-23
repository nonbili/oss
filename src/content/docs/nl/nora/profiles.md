---
title: Profielen en accounts
description: Gebruik meerdere accounts op dezelfde site met Nora-profielen, houd sessies per site gescheiden en browse zonder in te loggen.
sidebar:
  order: 3.6
---
Een profiel heeft eigen cookies en sitegegevens. Log in het ene profiel in met het ene account en in een tweede profiel met een ander account, en beide blijven ingelogd. Je kunt een profiel ook uitgelogd houden.

## Een profiel toevoegen

Open **Instellingen → Profielen en sessies** en tik op **+**. Geef het profiel een naam en een kleur, zodat je de tabbladen ervan uit elkaar kunt houden.

Het **⋮**-menu naast elk profiel heeft deze acties:

- **Bewerken:** De naam of kleur wijzigen.
- **Profielcookies exporteren:** De cookies van het profiel opslaan als bestand. Het bestand kan inlogsessies bevatten, dus deel het met niemand.
- **Gegevens wissen:** Overal in dit profiel uitloggen en de tabbladen ervan sluiten.
- **Verwijderen:** Het profiel, de gegevens en de tabbladen ervan verwijderen. Het profiel Default kan niet worden verwijderd.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Profielen en sessies</h2>
    <p class="screenshot-card__body">
      Je profielen, met daaronder de sessie-instellingen.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="De instellingen ‘Profielen en sessies’ in Nora met vier profielen, ‘Eén profiel per site’ en ‘Inlogmeldingen verbergen’" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Een profiel kiezen</h2>
    <p class="screenshot-card__body">
      Kies bovenaan een nieuw tabblad een profiel en open daarna een site.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="De nieuwtabbladpagina van Nora met de profielen Automatisch, Default, Work en Personal boven de lijst met sites" />
    </div>
  </figure>
</div>

## Een profiel kiezen voor een tabblad

- **Nieuw tabblad:** Kies bovenaan de pagina een profiel voordat je een site opent.
- **Tabblad dat al open is:** Kies **Heropenen in profiel** in het **⋮**-menu. Op desktop staat dit in het menu van het tabblad.
- **Link op een pagina:** Houd de link ingedrukt en kies **Openen in profiel**.

Links die je vanuit een tabblad opent, blijven in het profiel van dat tabblad.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Heropenen in profiel</h2>
    <p class="screenshot-card__body">
      Open de huidige pagina met een ander account.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="Het venster ‘Tabblad heropenen in profiel’ in Nora voor een Bluesky-pagina, met Default geselecteerd" />
    </div>
  </figure>
</div>

## Elke site automatisch gescheiden houden

Zet **Eén profiel per site** aan in **Instellingen → Profielen en sessies** om elke site een eigen sessie te geven zonder zelf profielen te maken. Dit staat standaard uit.

Nieuwe tabbladen gebruiken dan **Automatisch**. Een link die je vanaf een site opent, blijft in de sessie van die site, ook als de link naar een andere site leidt. Je kunt voor elk tabblad nog steeds een van je eigen profielen kiezen.

Tik op **Automatische profielen beheren** om deze sessies te bekijken en te verwijderen wat je niet meer nodig hebt. Als je een sessie verwijdert, word je op die site uitgelogd.

## Browsen zonder in te loggen

Zet **Inlogmeldingen verbergen** aan in **Instellingen → Profielen en sessies**. Nora voegt een profiel Anonymous toe dat meldingen om in te loggen of de app te openen verbergt op Facebook, Instagram, Threads, Tumblr en X. Je andere profielen veranderen niet.

In dit profiel wordt Instagram als desktopsite geopend, zodat je door de berichten van een openbaar account kunt blijven scrollen en ze kunt afspelen. Werkt een site zo niet goed, zet dan **Inlogmeldingen verbergen op deze site** uit in het **⋮**-menu ervan.

Zoek je openbare berichten, open dan **⋮ → Hulpmiddelen → Zoeken** en gebruik **Openbare berichten doorzoeken**. Hiermee doorzoek je via DuckDuckGo één netwerk tegelijk.

Deze modus verbergt meldingen. Je IP-adres wordt niet verborgen en privéaccounts worden niet toegankelijk.

## Inloggen met een cookie

Op sommige sites kun je niet inloggen vanuit een app. Kopieer dan je sessie uit een desktopbrowser:

1. Log op een computer in op de site. Kopieer daarna de `Cookie`-header van het paginaverzoek uit de ontwikkelaarstools van de browser, of exporteer een `cookies.txt`-bestand met een browserextensie.
2. Open in Nora dezelfde site in een tabblad.
3. Open **⋮ → Hulpmiddelen → Sitegegevens** en tik op **Cookie injecteren**.
4. Kies een profiel en plak de header of importeer het bestand.

Iedereen die deze cookies heeft, kan je account gebruiken. Deel ze niet en verwijder de kopieën als je klaar bent.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Sitegegevens</h2>
    <p class="screenshot-card__body">
      Exporteer, injecteer of wis cookies voor de geopende site.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="De hulpmiddelen voor sitegegevens in Nora met knoppen voor ‘cookies.txt exporteren’, ‘Cookie injecteren’ en ‘Sitegegevens wissen’" />
    </div>
  </figure>
</div>
