---
title: Datenschutz und Blockieren
description: Werbe- und Trackerblockierung, Linkbereinigung, Schutz vor WebRTC-Lecks und Proxy-Einstellungen in Nora.
sidebar:
  order: 3.7
---
Nora blockiert standardmäßig Werbung und Tracker, bereinigt Links und verhindert WebRTC-IP-Lecks. Einen Proxy können Sie zusätzlich verwenden.

## Werbung und Tracker blockieren

**Aktiviere Netzwerk-Blockierliste** unter **Einstellungen → Einstellungen** blockiert Anfragen an bekannte Werbe- und Tracking-Server. Die Funktion nutzt EasyList, EasyPrivacy und die Listen von Brave und ist standardmäßig eingeschaltet. Tippen Sie auf **Update Blockierliste**, um die neuesten Regeln zu laden.

Wenn eine Seite nicht funktioniert, schalten Sie **Werbung auf dieser Website blockieren** in ihrem **⋮**-Menü aus. Auf dem Desktop finden Sie die Option im Menü des Tabs. Auf anderen Websites wird weiterhin blockiert.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Einstellungen</h2>
    <p class="screenshot-card__body">
      Die Einstellungen für Blockierliste, WebRTC und Proxy stehen am Ende der Seite.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="Noras Einstellungen, in denen „Aktiviere Netzwerk-Blockierliste“ und „WebRTC-IP-Lecks verhindern“ eingeschaltet sind und „Proxy aktivieren“ ausgeschaltet ist" />
    </div>
  </figure>
</div>

## Tracking aus Links entfernen

Nora entfernt Tracking-Parameter wie `fbclid`, `igsh` und `utm_source`, wenn Sie einen Link öffnen, teilen oder kopieren. Sie müssen dafür nichts einschalten.

## WebRTC-Lecks verhindern

Websites können über WebRTC, die Technik hinter Anrufen im Browser, Ihre echte IP-Adresse herausfinden, selbst wenn Sie einen Proxy oder ein VPN verwenden. **WebRTC-IP-Lecks verhindern** unterbindet das und ist standardmäßig eingeschaltet.

Die meisten Anrufe funktionieren trotzdem. Wenn einer keine Verbindung herstellt, schalten Sie die Einstellung unter **Einstellungen → Einstellungen** aus und laden Sie die Seite neu.

## Proxy verwenden

Schalten Sie unter Android und iOS **Proxy aktivieren** unter **Einstellungen → Einstellungen** ein und geben Sie die Daten eines HTTP- oder SOCKS-Proxys ein. Er gilt für die Websites, die Sie öffnen, und für Feed. In der Desktop-App gibt es diese Einstellung nicht.

- Benutzername und Passwort bleiben auf Ihrem Gerät. Sie sind weder in Sicherungen noch in der Synchronisierung enthalten.
- Unter Android können andere Apps auf Ihrem Gerät die Proxy-Verbindung nutzen, solange Benutzername und Passwort eingetragen sind.
- iOS 16 unterstützt nur einen HTTP-Proxy, und nur für Feed. Alles andere erfordert iOS 17 oder neuer.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Proxy</h2>
    <p class="screenshot-card__body">
      Geben Sie Host und Port ein. Benutzername und Passwort sind optional.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="Noras Proxy-Einstellungen mit den Typen HTTP und SOCKS und Feldern für Host, Port, Benutzername und Passwort" />
    </div>
  </figure>
</div>

## Website-Daten löschen

Um sich von einer einzelnen Website abzumelden und ihre Daten zu entfernen, öffnen Sie sie und wählen Sie **⋮ → Werkzeuge → Website-Daten → Seiten-Daten löschen**. Das betrifft nur das aktuelle Profil. Wie Sie ein ganzes Profil leeren, erfahren Sie unter [Profile und Konten](/de/nora/profiles/).
