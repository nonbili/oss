---
title: "NouTube 0.7.12 macht die Wiedergabesteuerung auf Android neu anordenbar"
description: "Platziere Wiedergabesteuerungen auf Android genau dort, wo du sie brauchst, behalte Coverbilder in Opus-Downloads und wähle aus 26 App-Sprachen."
date: 2026-12-06
product: noutube
---

In NouTube 0.7.12 kannst du **Wiedergabegeschwindigkeit** und **Videoqualität** an den Anfang der Android-Werkzeugleiste setzen, damit sie beim Anschauen sofort griffbereit sind. Das Update fügt außerdem Coverbilder zu Opus-Downloads auf Android hinzu und erweitert NouTube auf 26 Sprachen.

## Wiedergabesteuerung in Reichweite platzieren

Öffne auf Android **Einstellungen → Aussehen → Werkzeugleistenschaltflächen**. Ziehe **Wiedergabegeschwindigkeit** und **Videoqualität** an den Anfang der Liste, damit sie beim Anschauen eines Videos zuerst in der Werkzeugleiste erscheinen. **Schlaf-Timer**, **Warteschlange** und **Angepinnte Skripte** lassen sich in derselben Liste neu anordnen.

Wische auf der Werkzeugleiste seitwärts, um weitere Schaltflächen zu erreichen. Ein verblassender Rand zeigt an, wenn es noch weitere Schaltflächen zum Scrollen gibt. Standardmäßig stehen die Wiedergabesteuerungen am Ende, damit deine Navigationsschaltflächen an ihrem Platz bleiben, wenn Wiedergabesteuerungen ein- und ausgeblendet werden.

![Android-Aussehen-Einstellungen mit aktivierter Wiedergabegeschwindigkeit und Videoqualität in den ersten beiden Zeilen unter Werkzeugleistenschaltflächen sowie Ziehgriffen rechts](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "Ziehe Wiedergabegeschwindigkeit und Videoqualität an den Anfang von Werkzeugleistenschaltflächen.")
![NouTube-Wiedergabeseite mit Big Buck Bunny im Hochformat, mit 1x-Geschwindigkeit und automatischer Qualität zuerst in der Werkzeugleiste und einem verblassenden Rand über den scrollbaren Schaltflächen](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "Geschwindigkeit und Qualität erscheinen zuerst in der Werkzeugleiste der Wiedergabeseite, mit einem verblassenden Rand als Hinweis auf weitere Schaltflächen.")

## Coverbilder in Opus-Downloads behalten

Wenn du auf Android Audio im Opus-Format herunterlädst, bettet NouTube Titel-Metadaten und das Video-Vorschaubild in die `.opus`-Datei ein. Ein kompatibler Audioplayer kann beim Öffnen der Datei den Titel und das Coverbild anzeigen.

![VLC-Audioplayer mit der lokal heruntergeladenen Big-Buck-Bunny-Opus-Datei samt eingebettetem Vorschaubild, Titel und dem Künstler-Tag Blender](/blog/noutube-0-7-12/android-opus-cover-art.webp "Beim Öffnen der heruntergeladenen .opus-Datei in VLC werden das eingebettete Coverbild und die Titel-Metadaten angezeigt.")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Community-Beiträge nach Kanal filtern

Wenn du einen Kanal bereits blockiert hast, blendet NouTube nun neben dessen Videos auch seine Community-Beiträge und Umfragen in deinem YouTube-Feed aus. Deine vorhandenen Kanaleinträge gelten automatisch. Um einen weiteren Kanal hinzuzufügen, öffne **Einstellungen → Sperrliste → Kanäle** und gib den Kanalnamen, das Handle oder die URL ein.

## Aus 26 Sprachen wählen

NouTube unterstützt jetzt Arabisch, Niederländisch, Estnisch, Griechisch, Ungarisch, Koreanisch, Lettisch, Schwedisch und Thailändisch. Wähle deine App-Sprache unter **Einstellungen → Aussehen → Sprache**. Dieses Update ergänzt außerdem fehlende Übersetzungen für bestehende Sprachen.

Du kannst auf [Weblate](https://hosted.weblate.org/projects/noutube) dabei helfen, die Übersetzungen zu verbessern.

## Weitere Fehlerbehebungen

- **„Ask Gemini“-Schaltfläche ausblenden** lässt die „Mag ich“- und „Mag ich nicht“-Schaltflächen von YouTube nun sichtbar.
- Auf Android verarbeitet der YouTube-Player das Wischen in den Vollbildmodus direkt, was Gestenkonflikte reduziert.
- Text ist beim Tippen in den Dialogen für Cookies und den Schlaf-Timer wieder sichtbar.
- **In Fotos sichern** stürzt auf iOS nicht mehr ab, und die NouTube-Werkzeugleiste bleibt auf dem iPad frei von den Fenstersteuerungen.

[NouTube installieren oder aktualisieren](/de/noutube/install/) oder [v0.7.12 auf GitHub ansehen](https://github.com/nonbili/NouTube/releases/tag/v0.7.12).
