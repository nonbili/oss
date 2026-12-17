---
title: 'Nora 0.9.9 bringt Tabs auf Android in Daumenreichweite'
description: 'Wechsle Tabs vom unteren Bildschirmrand aus, überspringe bestimmte Seiten in Benutzerstilen und Skripten und durchsuche Xueqiu direkt aus einem neuen Tab.'
date: 2026-12-17
product: nora
---

Tippe auf einem Android-Smartphone auf die Tab-Anzahl, und deine Tabs gleiten vom unteren Bildschirmrand nach oben. Nora öffnet die Liste bei deinem aktuellen Tab, während **+** und **Alles schließen** beim Scrollen immer sichtbar bleiben. Tippe auf einen Tab, um zu wechseln, oder wische vom oberen Rand der Liste nach unten, um sie zu schließen.

![Tab-Umschalter in Nora für Android mit Wikipedia, GitHub und dem ausgewählten Tab „Nonbili OSS“ in einer Ansicht am unteren Bildschirmrand](/blog/nora-0-9-9/tab-switcher.webp "Der aktuelle Tab ist in der Liste hervorgehoben.")

Möchtest du deine Verknüpfungen für neue Tabs ebenfalls in Reichweite haben? Aktiviere den **Einhandmodus** unter **Einstellungen → Aussehen → Symbolleiste**. Diese Einstellung befand sich zuvor im Tab-Umschalter. Sie verschiebt Verknüpfungen nun nach unten, ohne die Höhe der Tab-Liste einzuschränken.

## Bestimmte Seiten in Benutzerstilen und Skripten überspringen

Ein Benutzerstil, der Artikel besser lesbar macht, drückt möglicherweise auch Gruppenseiten und Suchergebnisse in eine schmale Spalte. Solche Seiten kannst du jetzt aussparen.

Öffne den Stil unter **Einstellungen → Benutzerstile und Skripte** und gib `/groups/*, *search_results*` bei **Ausgeschlossene Pfade** ein. Nora prüft jedes durch Kommas getrennte Muster gegen den Pfad und die Query-Parameter der Seite. Das `*` steht für beliebigen Text.

- `/groups/*` überspringt jede Seite unter `/groups/`, wie zum Beispiel `/groups/42/`.
- `*search_results*` überspringt jede Seite mit `search_results` irgendwo im Pfad oder in den Query-Parametern, wie zum Beispiel `/browse?view=search_results`.

![Editor für Benutzerstile in Nora mit example.com unter Host-Globs und /groups/\*, \*search_results\* unter Ausgeschlossene Pfade](/blog/nora-0-9-9/exclude-paths.webp "Trenne mehrere Ausnahmen durch ein Komma.")

Nora entfernt den Stil, wenn du eine ausgeschlossene Seite besuchst, und wendet ihn wieder an, wenn du sie verlässt – selbst dann, wenn die Website Seiten ohne Neuladen wechselt.

Benutzerdefinierte Skripte verfügen über dasselbe Feld **Ausgeschlossene Pfade**. Nora startet ein Skript nicht auf einer ausgeschlossenen Seite. Wenn dein Skript beim Wechseln zwischen Seiten weiterläuft, kann es `noraUserScript.isExcluded()` aufrufen, um zu entscheiden, wann es pausieren soll.

Bei Stilen deckt die Eingabe von `example.com` unter **Host-Globs** jetzt auch `www.example.com` ab. **Vorschau** warnt dich außerdem, wenn der Stil nicht aktiv bleibt, weil er deaktiviert ist, der Host nicht übereinstimmt oder die Seite ausgeschlossen ist.

## Xueqiu zu einem neuen Tab hinzufügen

Du kannst die Verknüpfung und die Suche getrennt aktivieren. Beide sind standardmäßig deaktiviert.

- Aktiviere **Xueqiu** unter **Einstellungen → Dienste**, um es zu deinen Verknüpfungen für neue Tabs hinzuzufügen.
- Aktiviere **Xueqiu** unter **Einstellungen → Suche**, um die Website direkt aus einem neuen Tab heraus zu durchsuchen.

## Was sich sonst noch geändert hat

- **X** — Wenn du den Werbeblocker aktiviert hast, filtert Nora nun Werbung sowohl in der neuen als auch in der vorherigen Version des Web-Clients von X heraus.
- **Android** — Auf Seiten mit vielen Bildern konnte langes Drücken das falsche Bild speichern. Nora speichert jetzt das Bild, das du angetippt hast.
- **iPadOS** — Die Symbolleiste richtet sich jetzt an den Fenstersteuerungen aus, ohne sie zu überlappen.
- **Sprachen** — Mit Japanisch, Niederländisch, Thailändisch und Persisch unterstützt Nora nun 26 Sprachen. Dieses Release korrigiert außerdem bestehende Übersetzungen und ergänzt fehlende Einträge. Wähle eine Sprache unter **Einstellungen → Aussehen → Sprache** oder [hilf auf Weblate bei der Übersetzung von Nora](https://hosted.weblate.org/projects/nora).

[Änderungen auf GitHub ansehen](https://github.com/nonbili/Nora/compare/v0.9.8...v0.9.9).

## Nora herunterladen

[Installiere oder aktualisiere Nora](/de/nora/install/) oder sieh dir die [Nora-Dokumentation](/de/nora/) an, um mehr zu erfahren.
