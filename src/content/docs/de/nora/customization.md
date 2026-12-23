---
title: Eigene Stile und Skripte
description: Blenden Sie Teile sozialer Websites aus und fügen Sie in Nora eigenes CSS und JavaScript hinzu.
sidebar:
  order: 8
---
Nora hat Schalter, mit denen Sie häufige Ablenkungen ausblenden. Außerdem können Sie für jede Website eigenes CSS und JavaScript hinzufügen.

## Integrierte Optionen verwenden

Öffnen Sie **Einstellungen → Dienste**. Die Optionen für eine Website stehen unter ihrem Namen:

- **Facebook:** Den Feed ausblenden.
- **Reddit:** Spielbeiträge ausblenden oder unter Android und iOS das alte Reddit öffnen.
- **X:** Die Tabs der Startseiten-Timeline, Grok, Empfehlungen oder Interaktionszahlen ausblenden. Sie können auch mit **Folgen** starten und die neuesten Suchergebnisse zuerst anzeigen.

Nach der Installation von Nora ist nur **X-Navigationsleiste unten beim Scrollen ausblenden** eingeschaltet. Sie können hier auch eine Website ausschalten, um sie von der neuen Tab-Seite zu entfernen.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Dienste</h2>
    <p class="screenshot-card__body">
      Optionen für jede Website. X hat die meisten.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/services.webp" width="1080" height="2220" alt="Noras Einstellungen für Dienste mit den Schaltern für X, darunter „Grok-Oberfläche in X ausblenden“ und „X-Interaktionszahlen ausblenden“" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Benutzerstile und Skripte</h2>
    <p class="screenshot-card__body">
      Schalten Sie Ihre eigenen Stile und Skripte ein oder aus.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/styles.webp" width="1080" height="2220" alt="Noras Seite „Benutzerstile und Skripte“ mit Beispielen für eigene Stile und Skripte, jeweils mit einem Schalter" />
    </div>
  </figure>
</div>

## Stil hinzufügen

1. Öffnen Sie **Einstellungen → Benutzerstile und Skripte** und tippen Sie auf **Stil hinzufügen**.
2. Geben Sie einen Namen ein und tragen Sie unter **Host-Globs** die Websites ein, für die der Stil gilt.
3. Schreiben Sie Ihr CSS oder wählen Sie **CSS importieren**, um eine Datei zu laden.
4. Tippen Sie auf **Vorschau**, um den Stil im aktuellen Tab auszuprobieren, und speichern Sie ihn dann.

Dieses Beispiel blendet die Bilder in Beiträgen auf X aus:

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Benutzerdefinierten Stil bearbeiten</h2>
    <p class="screenshot-card__body">
      Wählen Sie die Websites aus, überspringen Sie einzelne Seiten und sehen Sie sich das Ergebnis in der Vorschau an.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/style-editor.webp" width="1080" height="2220" alt="Noras Editor für benutzerdefinierte Stile mit Feldern für Name, Host-Globs, ausgeschlossene Pfade und CSS" />
    </div>
  </figure>
</div>

## Festlegen, wo etwas gilt

Trennen Sie mehrere Einträge durch Kommas.

| **Host-Globs** | Gilt für |
| --- | --- |
| `reddit.com` | `reddit.com`. Stile gelten auch für `www.reddit.com`, Skripte nicht. |
| `*.reddit.com` | Jede Subdomain, zum Beispiel `www.reddit.com` und `old.reddit.com` |

Um einzelne Seiten dieser Websites zu überspringen, verwenden Sie **Ausgeschlossene Pfade**. Nora vergleicht jeden Eintrag mit dem gesamten Pfad und der Query der Adresse. `*` steht für beliebigen Text:

| **Ausgeschlossene Pfade** | Überspringt |
| --- | --- |
| `/groups/*` | Jede Seite unter `/groups/` |
| `*search_results*` | Jede Seite mit `search_results` im Pfad oder in der Query |

## Skript hinzufügen

Tippen Sie auf derselben Seite auf **Skript hinzufügen**. Ein Skript wird jedes Mal einmal ausgeführt, wenn eine passende Seite geladen wird. Tippen Sie auf **Ausführen**, um es im aktuellen Tab auszuprobieren.

**An Symbolleiste anheften** fügt der Symbolleiste auf passenden Websites eine Schaltfläche für das Skript hinzu, sodass Sie es bei Bedarf ausführen können.

Sie können auch eine Userscript-Datei importieren. Nora liest den Namen, die Websites aus `@match` und `@include` sowie die Ausschlüsse. Von `@match` wird nur der Website-Teil verwendet, nicht der Pfad. Die `GM_`-Funktionen, die manche Userscripts benötigen, stellt Nora nicht bereit. Solche Skripte funktionieren daher möglicherweise nicht.

Wenn ein Skript weiterläuft, während Sie sich auf einer Website bewegen, kann es mit `noraUserScript.isExcluded()` prüfen, ob es auf der aktuellen Seite pausieren soll.

Ein Skript kann auf den Websites, für die es gilt, alles lesen und ändern, auch Ihr Konto dort. Fügen Sie nur Skripte hinzu, denen Sie vertrauen.

## Wenn etwas nicht mehr funktioniert

Websites ändern sich häufig, und dabei können Stile oder Skripte kaputtgehen. Schalten Sie Ihre Stile und Skripte nacheinander aus, um die Ursache zu finden. Kurze Regeln für eine einzelne Website lassen sich am leichtesten reparieren.
