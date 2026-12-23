---
title: Prywatność i blokowanie
description: Blokowanie reklam i elementów śledzących, czyszczenie linków, ochrona przed wyciekami WebRTC i ustawienia proxy w Nora.
sidebar:
  order: 3.7
---
Nora domyślnie blokuje reklamy i elementy śledzące, czyści linki i zapobiega wyciekom adresu IP przez WebRTC. Korzystanie z proxy jest opcjonalne.

## Blokowanie reklam i elementów śledzących

Opcja **Włącz sieciową listę blokowania** w sekcji **Ustawienia → Preferencje** blokuje żądania do znanych serwerów reklamowych i śledzących. Używa list EasyList, EasyPrivacy i Brave i jest domyślnie włączona. Dotknij **Zaktualizuj listę blokowania**, aby pobrać najnowsze reguły.

Jeśli strona nie działa, wyłącz **Blokuj reklamy w tej witrynie** w jej menu **⋮**. Na komputerze ta opcja znajduje się w menu karty. W innych witrynach blokowanie pozostanie włączone.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Preferencje</h2>
    <p class="screenshot-card__body">
      Ustawienia listy blokowania, WebRTC i proxy znajdują się na końcu strony.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="„Preferencje” w Nora z włączonymi opcjami „Włącz sieciową listę blokowania” i „Zapobiegaj wyciekom IP przez WebRTC” oraz wyłączoną opcją „Włącz proxy”" />
    </div>
  </figure>
</div>

## Usuwanie śledzenia z linków

Gdy otwierasz, udostępniasz lub kopiujesz link, Nora usuwa z niego parametry śledzenia, takie jak `fbclid`, `igsh` i `utm_source`. Nie musisz niczego włączać.

## Zapobieganie wyciekom WebRTC

Witryny mogą użyć WebRTC, technologii obsługującej rozmowy w przeglądarce, aby poznać Twój prawdziwy adres IP, nawet gdy korzystasz z proxy lub VPN. Opcja **Zapobiegaj wyciekom IP przez WebRTC** to uniemożliwia i jest domyślnie włączona.

Większość rozmów nadal działa. Jeśli któraś się nie łączy, wyłącz tę opcję w sekcji **Ustawienia → Preferencje** i odśwież stronę.

## Korzystanie z proxy

Na Androidzie i iOS włącz opcję **Włącz proxy** w sekcji **Ustawienia → Preferencje** i wpisz dane proxy HTTP lub SOCKS. Działa ono dla otwieranych witryn i Feedu. Aplikacja na komputery nie ma tego ustawienia.

- Nazwa użytkownika i hasło pozostają na Twoim urządzeniu. Nie obejmuje ich kopia zapasowa ani synchronizacja.
- Na Androidzie, gdy ustawisz nazwę użytkownika i hasło, z połączenia proxy mogą korzystać też inne aplikacje na urządzeniu.
- iOS 16 obsługuje tylko proxy HTTP i tylko dla Feedu. Wszystko inne wymaga iOS 17 lub nowszego.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Proxy</h2>
    <p class="screenshot-card__body">
      Wpisz host i port. Nazwa użytkownika i hasło są opcjonalne.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="Ustawienia proxy w Nora z typami HTTP i SOCKS oraz polami na host, port, nazwę użytkownika i hasło" />
    </div>
  </figure>
</div>

## Czyszczenie danych witryny

Aby wylogować się z jednej witryny i usunąć jej dane, otwórz ją i wybierz **⋮ → Narzędzia → Dane witryny → Wyczyść dane witryny**. Dotyczy to tylko bieżącego profilu. Jak wyczyścić cały profil, przeczytasz na stronie [Profile i konta](/pl/nora/profiles/).
