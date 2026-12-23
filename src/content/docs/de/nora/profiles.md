---
title: Profile und Konten
description: Verwenden Sie mit Nora-Profilen mehrere Konten auf derselben Website, trennen Sie Sitzungen je Website und surfen Sie ohne Anmeldung.
sidebar:
  order: 3.6
---
Ein Profil hat eigene Cookies und Website-Daten. Melden Sie sich in einem Profil mit einem Konto und in einem zweiten Profil mit einem anderen Konto an, und beide bleiben angemeldet. Sie können ein Profil auch ohne Anmeldung verwenden.

## Profil hinzufügen

Öffnen Sie **Einstellungen → Profile & Sitzungen** und tippen Sie auf **+**. Geben Sie dem Profil einen Namen und eine Farbe, damit Sie seine Tabs unterscheiden können.

Das **⋮**-Menü neben jedem Profil enthält diese Aktionen:

- **Bearbeiten:** Name oder Farbe ändern.
- **Profil-Cookies exportieren:** Die Cookies des Profils als Datei speichern. Die Datei kann Anmeldesitzungen enthalten, geben Sie sie also nicht weiter.
- **Daten löschen:** In diesem Profil überall abmelden und seine Tabs schließen.
- **Löschen:** Das Profil, seine Daten und seine Tabs entfernen. Das Profil Default kann nicht gelöscht werden.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Profile & Sitzungen</h2>
    <p class="screenshot-card__body">
      Ihre Profile, darunter die Sitzungseinstellungen.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="Noras Einstellungen „Profile & Sitzungen“ mit vier Profilen, „Ein Profil je Seite“ und „Anmeldeaufforderungen ausblenden“" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Profil auswählen</h2>
    <p class="screenshot-card__body">
      Wählen Sie oben in einem neuen Tab ein Profil aus und öffnen Sie dann eine Website.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="Noras neue Tab-Seite mit den Profilen Automatisch, Default, Work und Personal über der Liste der Websites" />
    </div>
  </figure>
</div>

## Profil für einen Tab auswählen

- **Neuer Tab:** Wählen Sie oben auf der Seite ein Profil aus, bevor Sie eine Website öffnen.
- **Bereits geöffneter Tab:** Wählen Sie **Im Profil neu öffnen** im **⋮**-Menü. Auf dem Desktop finden Sie den Eintrag im Menü des Tabs.
- **Link auf einer Seite:** Halten Sie den Link gedrückt und wählen Sie **Im Profil öffnen**.

Links, die Sie aus einem Tab öffnen, bleiben im Profil dieses Tabs.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Im Profil neu öffnen</h2>
    <p class="screenshot-card__body">
      Wechseln Sie auf der aktuellen Seite zu einem anderen Konto.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="Noras Fenster „Tab im Profil neu öffnen“ für eine Bluesky-Seite, Default ist ausgewählt" />
    </div>
  </figure>
</div>

## Alle Websites automatisch trennen

Schalten Sie **Ein Profil je Seite** unter **Einstellungen → Profile & Sitzungen** ein, um jeder Website eine eigene Sitzung zu geben, ohne selbst Profile zu erstellen. Standardmäßig ist die Option ausgeschaltet.

Neue Tabs verwenden dann **Automatisch**. Ein Link, den Sie auf einer Website öffnen, bleibt in der Sitzung dieser Website, auch wenn er zu einer anderen Website führt. Sie können für jeden Tab weiterhin eines Ihrer eigenen Profile auswählen.

Tippen Sie auf **Automatische Profile organisieren**, um diese Sitzungen zu sehen und nicht mehr benötigte zu löschen. Wenn Sie eine löschen, werden Sie von der jeweiligen Website abgemeldet.

## Ohne Anmeldung surfen

Schalten Sie **Anmeldeaufforderungen ausblenden** unter **Einstellungen → Profile & Sitzungen** ein. Nora fügt ein Profil „Anonymous“ hinzu, das Anmelde- und „In App öffnen“-Aufforderungen auf Facebook, Instagram, Threads, Tumblr und X ausblendet. Ihre anderen Profile ändern sich nicht.

In diesem Profil wird Instagram als Desktop-Website geöffnet, damit Sie die Beiträge eines öffentlichen Kontos weiter durchblättern und abspielen können. Wenn eine Website so nicht gut funktioniert, schalten Sie **Anmeldeaufforderungen auf dieser Website ausblenden** in ihrem **⋮**-Menü aus.

Um öffentliche Beiträge zu finden, öffnen Sie **⋮ → Werkzeuge → Suche** und verwenden Sie **Öffentliche Beiträge suchen**. Die Suche läuft über DuckDuckGo und durchsucht jeweils ein Netzwerk.

Dieser Modus blendet Aufforderungen aus. Er verbirgt nicht Ihre IP-Adresse und macht keine privaten Konten zugänglich.

## Mit einem Cookie anmelden

Manche Websites verweigern die Anmeldung innerhalb einer App. Kopieren Sie in diesem Fall Ihre Sitzung aus einem Desktop-Browser:

1. Melden Sie sich auf einem Computer bei der Website an. Kopieren Sie dann den `Cookie`-Header der Seitenanfrage aus den Entwicklertools des Browsers oder exportieren Sie mit einer Browser-Erweiterung eine `cookies.txt`-Datei.
2. Öffnen Sie in Nora dieselbe Website in einem Tab.
3. Öffnen Sie **⋮ → Werkzeuge → Website-Daten** und tippen Sie auf **Cookie einfügen**.
4. Wählen Sie ein Profil aus und fügen Sie dann den Header ein oder importieren Sie die Datei.

Wer diese Cookies hat, kann Ihr Konto benutzen. Geben Sie sie nicht weiter und löschen Sie die Kopien, wenn Sie fertig sind.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Website-Daten</h2>
    <p class="screenshot-card__body">
      Cookies der geöffneten Website exportieren, einfügen oder löschen.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="Noras Werkzeuge für Website-Daten mit den Schaltflächen „cookies.txt exportieren“, „Cookie einfügen“ und „Seiten-Daten löschen“" />
    </div>
  </figure>
</div>
