---
title: Eigene Stile und Skripte
description: Fügen Sie in NouTube eigenes CSS und JavaScript zu YouTube und YouTube Music hinzu.
sidebar:
  order: 8
---
NouTube hat Schalter, mit denen Sie Shorts, Kommentare und andere Teile von YouTube ausblenden. Siehe [Wiedergabe und ablenkungsfreies Ansehen](/de/noutube/playback/). Für alles andere können Sie unter **Einstellungen → Benutzerstile und -skripte** eigenes CSS und JavaScript hinzufügen.

## Stil hinzufügen

1. Tippen Sie auf **Stil hinzufügen** und geben Sie einen Namen ein.
2. Schreiben Sie Ihr CSS oder tippen Sie auf die Ordnerschaltfläche, um eine Datei zu laden.
3. Tippen Sie auf **Speichern**.

Dieses Beispiel macht die Vorschaubilder von Videos grau:

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

Stile gelten sowohl für YouTube als auch für YouTube Music. YouTube verwendet auf Smartphones und Computern unterschiedliche Seiten. Ein Stil für die eine Version funktioniert daher möglicherweise in der anderen nicht.

## Skript hinzufügen

1. Tippen Sie auf **Skript hinzufügen** und geben Sie einen Namen ein.
2. Schreiben Sie Ihr JavaScript oder tippen Sie auf die Ordnerschaltfläche, um eine Datei zu laden.
3. Tippen Sie auf **Ausführen**, um es auf der aktuellen Seite auszuprobieren, und dann auf **Speichern**.

Dieses Beispiel scrollt zurück zum Seitenanfang:

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

Für jedes Skript gibt es zwei Optionen:

- **An Werkzeugleiste anheften:** Fügt der Werkzeugleiste eine Schaltfläche hinzu, sodass Sie das Skript bei Bedarf ausführen können. Wenn Sie mehrere Skripte anheften, öffnet die Schaltfläche eine Liste.
- **Beim Dokumentstart ausführen:** Führt das Skript aus, bevor die Seite aufgebaut wird. Verwenden Sie dies für Skripte, die etwas ändern müssen, bevor YouTube lädt. Auf dem Desktop ist die Option noch nicht verfügbar.

Eingeschaltete Skripte werden außerdem bei jedem Laden einer Seite ausgeführt, auch angeheftete. Beim Wechsel von einem Video zum nächsten wird meist keine neue Seite geladen, das Skript läuft dann also nicht noch einmal.

![NouTubes Editor für eigene Stile mit einem Stil namens „Gray thumbnails“](/screenshots/noutube/customization/style-editor.webp "Ein Stil braucht nur einen Namen und etwas CSS.")
![NouTubes Editor für eigene Skripte mit einem Skript namens „Back to top“, das an die Werkzeugleiste angeheftet ist](/screenshots/noutube/customization/script-editor.webp "Probieren Sie ein Skript mit „Ausführen“ aus, bevor Sie es speichern.")

## Userscript importieren

Wenn Sie eine Userscript-Datei laden, liest NouTube den Namen und den Zeitpunkt der Ausführung aus. Die `@match`-Regeln werden ignoriert, das Skript läuft also auf YouTube und YouTube Music. Die `GM_`-Funktionen, die manche Userscripts benötigen, stellt NouTube nicht bereit. Solche Skripte funktionieren daher möglicherweise nicht.

Ein Skript kann auf YouTube alles lesen und ändern, auch Ihr Konto, wenn Sie angemeldet sind. Fügen Sie nur Skripte hinzu, denen Sie vertrauen.

## Stile und Skripte sichern

**Einstellungen exportieren** unter **Einstellungen → Import & Export** speichert Ihre Stile und Skripte zusammen mit Ihren Einstellungen. Siehe [Synchronisierung und Sicherung](/de/noutube/sync-and-backup/).

## Wenn etwas nicht mehr funktioniert

YouTube ändert sich häufig, und dabei können Stile oder Skripte kaputtgehen. Schalten Sie sie mit den Schaltern unter **Benutzerstile und -skripte** nacheinander aus, um die Ursache zu finden. Kurze Regeln lassen sich am leichtesten reparieren.
