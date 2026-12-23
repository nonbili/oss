---
title: Profile i konta
description: Używaj kilku kont w tym samym serwisie dzięki profilom Nora, oddzielaj sesje poszczególnych witryn i przeglądaj bez logowania.
sidebar:
  order: 3.6
---
Profil ma własne pliki cookie i dane witryn. Zaloguj się na jedno konto w jednym profilu, a na drugie w innym, a oba pozostaną zalogowane. Możesz też mieć profil bez zalogowanych kont.

## Dodawanie profilu

Otwórz **Ustawienia → Profile i sesje** i dotknij **+**. Nadaj profilowi nazwę i kolor, aby łatwo odróżniać jego karty.

Menu **⋮** obok każdego profilu zawiera te działania:

- **Edytuj:** Zmień nazwę lub kolor.
- **Eksportuj pliki cookie profilu:** Zapisz pliki cookie profilu w pliku. Może on zawierać sesje logowania, więc nikomu go nie udostępniaj.
- **Wyczyść dane:** Wyloguj się ze wszystkich kont w tym profilu i zamknij jego karty.
- **Usuń:** Usuń profil, jego dane i karty. Profilu Default nie można usunąć.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Profile i sesje</h2>
    <p class="screenshot-card__body">
      Twoje profile, a pod nimi ustawienia sesji.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="Ustawienia „Profile i sesje” w Nora z czterema profilami oraz opcjami „Jeden profil na witrynę” i „Ukrywaj prośby o zalogowanie”" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Wybór profilu</h2>
    <p class="screenshot-card__body">
      Wybierz profil u góry nowej karty, a potem otwórz witrynę.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="Strona nowej karty w Nora z profilami „Automatyczny”, Default, Work i Personal nad listą witryn" />
    </div>
  </figure>
</div>

## Wybór profilu dla karty

- **Nowa karta:** Wybierz profil u góry strony, zanim otworzysz witrynę.
- **Otwarta już karta:** Wybierz **Otwórz ponownie w profilu** z menu **⋮**. Na komputerze ta opcja znajduje się w menu karty.
- **Link na stronie:** Przytrzymaj link i wybierz **Otwórz w profilu**.

Linki otwierane z karty pozostają w jej profilu.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Otwórz ponownie w profilu</h2>
    <p class="screenshot-card__body">
      Przełącz bieżącą stronę na inne konto.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="Okno „Otwórz ponownie kartę w profilu” w Nora z profilem Default wybranym dla strony Bluesky" />
    </div>
  </figure>
</div>

## Automatyczne oddzielanie każdej witryny

Włącz opcję **Jeden profil na witrynę** w sekcji **Ustawienia → Profile i sesje**, aby każda witryna miała własną sesję bez samodzielnego tworzenia profili. Domyślnie jest wyłączona.

Nowe karty używają wtedy profilu **Automatyczny**. Link otwarty z witryny pozostaje w jej sesji, nawet jeśli prowadzi do innej witryny. Dla każdej karty nadal możesz wybrać jeden z własnych profili.

Dotknij **Zarządzaj profilami automatycznymi**, aby zobaczyć te sesje i usunąć niepotrzebne. Usunięcie sesji powoduje wylogowanie z danej witryny.

## Przeglądanie bez logowania

Włącz opcję **Ukrywaj prośby o zalogowanie** w sekcji **Ustawienia → Profile i sesje**. Nora doda profil anonimowy, który ukrywa komunikaty o logowaniu i otwieraniu w aplikacji na Facebooku, Instagramie, Threads, Tumblr i X. Pozostałe profile się nie zmienią.

W tym profilu Instagram otwiera się w wersji na komputer, dzięki czemu możesz dalej przewijać posty konta publicznego i je odtwarzać. Jeśli jakaś witryna źle działa w tym trybie, wyłącz **Ukrywaj prośby o zalogowanie w tej witrynie** w jej menu **⋮**.

Aby znaleźć publiczne posty, otwórz **⋮ → Narzędzia → Szukaj** i użyj pola **Szukaj publicznych postów**. Przeszukuje ono jedną sieć naraz przez DuckDuckGo.

Ten tryb ukrywa komunikaty. Nie ukrywa Twojego adresu IP ani nie odblokowuje kont prywatnych.

## Logowanie za pomocą pliku cookie

Niektóre serwisy nie pozwalają zalogować się wewnątrz aplikacji. W takim przypadku skopiuj sesję z przeglądarki na komputerze:

1. Na komputerze zaloguj się w serwisie. Potem skopiuj nagłówek `Cookie` z żądania strony w narzędziach dla programistów albo wyeksportuj plik `cookies.txt` za pomocą rozszerzenia przeglądarki.
2. W Nora otwórz tę samą witrynę w karcie.
3. Otwórz **⋮ → Narzędzia → Dane witryny** i dotknij **Wstrzyknij cookie**.
4. Wybierz profil, a potem wklej nagłówek lub zaimportuj plik.

Każdy, kto ma te pliki cookie, może korzystać z Twojego konta. Nie udostępniaj ich, a po zakończeniu usuń kopie.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Dane witryny</h2>
    <p class="screenshot-card__body">
      Eksportuj, wstrzykuj lub usuwaj pliki cookie otwartej witryny.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="Narzędzia „Dane witryny” w Nora z przyciskami „Eksportuj cookies.txt”, „Wstrzyknij cookie” i „Wyczyść dane witryny”" />
    </div>
  </figure>
</div>
