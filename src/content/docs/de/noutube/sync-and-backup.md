---
title: Synchronisierung und Sicherung
description: Was NouTube zwischen Geräten synchronisiert, was auf Ihrem Gerät bleibt und wie Sie Ihre Einstellungen sichern und wiederherstellen.
sidebar:
  order: 8.5
---
Speichern Sie kostenlos eine Sicherungsdatei oder synchronisieren Sie Ihre Geräte mit dem optionalen kostenpflichtigen Plan von NouTube. Ihre Anmeldungen sind in beiden Fällen nicht enthalten, auf einem neuen Gerät müssen Sie sich also erneut bei Ihren Konten anmelden.

## Was enthalten ist

Eine Sicherung besteht aus zwei Dateien, einer für Ihre Bibliothek und einer für Ihre Einstellungen.

| | Sicherung | Synchronisierung |
| --- | --- | --- |
| Bibliothek und Ordner | Bibliotheksdatei | Ja |
| Einstellungen | Einstellungsdatei | Ja |
| Eigene Stile und Skripte | Einstellungsdatei | Ja |
| Blockierliste | Einstellungsdatei | Nein |
| Wiedergabeverlauf | Nein | Nein |
| Warteschlange | Nein | Nein |
| Heruntergeladene Dateien und Download-Ordner | Nein | Nein |
| Benutzername und Passwort des Proxys | Nein | Nein |

Die Kanäle unter **Feeds** stammen aus Ihrer Bibliothek und werden daher mit ihr übertragen.

## Sicherung erstellen

**Einstellungen → Import & Export**:

- **Lesezeichen als CSV-Datei exportieren** speichert Ihre Bibliothek mit ihren Ordnern.
- **Einstellungen exportieren** speichert Einstellungen, Blockierliste, Stile und Skripte in einer JSON-Datei.

![Seite für Import und Export in NouTube mit drei Importoptionen und zwei Exportoptionen](/screenshots/noutube/sync-and-backup/import-export.webp "Exportieren Sie beide Dateien, um Bibliothek und Einstellungen zu sichern.")

## Sicherung wiederherstellen

Verwenden Sie auf derselben Seite die Option, die zur Datei passt:

- **Liste mit Links importieren** ist für die CSV-Datei. Ihre Einträge werden zu Ihrer Bibliothek **hinzugefügt**.
- **Einstellungen importieren** ist für die JSON-Datei. Ihre aktuellen Einstellungen, Blockierliste, Stile und Skripte werden **ersetzt**.

NouTube warnt Sie, wenn die Datei eigene Skripte enthält, die eingeschaltet sind. Importieren Sie nur Dateien, denen Sie vertrauen.

Wie Sie Abos und Playlists aus einem Google-Konto übernehmen, lesen Sie unter [YouTube-Abos übertragen](/de/noutube/library/#youtube-abos-übertragen).

## Geräte synchronisieren

Öffnen Sie **Einstellungen → Synchronisieren** und melden Sie sich bei einem NouTube-Konto an. **Aktueller Plan** zeigt, ob Ihr Plan die Synchronisierung enthält. Melden Sie sich dann auf Ihren anderen Geräten beim selben Konto an. Tippen Sie zum Anmelden auf **Login NouTube**. Gemeint ist ein NouTube-Konto, nicht Ihr Google-Konto.

Änderungen von allen Geräten werden zusammengeführt. Wenn zwei Geräte dasselbe ändern, behält NouTube die bereits synchronisierte Änderung und speichert eine Kopie der Version dieses Geräts. Sie können diese Kopie auf der Seite **Synchronisieren** wiederherstellen.

## Zu einem anderen Synchronisierungskonto wechseln

Wenn dieses Gerät Daten eines anderen NouTube-Kontos enthält, pausiert die Synchronisierung, bis Sie eine Auswahl treffen:

- **Daten dieses Kontos verwenden:** Ersetzt die Daten auf diesem Gerät.
- **Dieses Gerät mit dem Konto zusammenführen:** Fügt dem Konto hinzu, was nur auf diesem Gerät vorhanden ist.

In beiden Fällen legt NouTube zuerst eine Sicherung dieses Geräts an. Um sie als Dateien zu speichern, tippen Sie auf **Daten von vor dem Wechsel exportieren**.

Wie NouTube mit Ihren Daten umgeht, lesen Sie in der [Datenschutzerklärung](https://inks.page/p/privacy).
