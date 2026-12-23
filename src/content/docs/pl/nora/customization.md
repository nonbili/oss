---
title: Własne style i skrypty
description: Ukrywaj elementy serwisów społecznościowych i dodawaj w Nora własny CSS i JavaScript.
sidebar:
  order: 8
---
Nora ma przełączniki, które ukrywają to, co najczęściej rozprasza. Do każdej witryny możesz też dodać własny CSS i JavaScript.

## Wbudowane opcje

Otwórz **Ustawienia → Serwisy**. Opcje każdej witryny znajdują się pod jej nazwą:

- **Facebook:** Ukryj aktualności.
- **Reddit:** Ukryj posty z grami albo otwieraj stary Reddit na Androidzie i iOS.
- **X:** Ukryj karty głównej osi czasu, Groka, rekomendacje lub liczniki interakcji. Możesz też zaczynać od karty **Obserwowani** i wyświetlać najpierw najnowsze wyniki wyszukiwania.

Po zainstalowaniu Nora włączona jest tylko opcja **Ukrywaj dolny pasek nawigacji X przy przewijaniu**. Możesz tu również wyłączyć witrynę, aby usunąć ją ze strony nowej karty.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Serwisy</h2>
    <p class="screenshot-card__body">
      Opcje poszczególnych witryn. Najwięcej ma ich X.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/services.webp" width="1080" height="2220" alt="Ustawienia „Serwisy” w Nora z przełącznikami dla X, w tym „Ukryj interfejs Grok na X” i „Ukryj liczniki interakcji na X”" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Style i skrypty użytkownika</h2>
    <p class="screenshot-card__body">
      Włączaj i wyłączaj własne style i skrypty.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/styles.webp" width="1080" height="2220" alt="Strona „Style i skrypty użytkownika” w Nora z przykładowymi stylami i skryptami, każdy z własnym przełącznikiem" />
    </div>
  </figure>
</div>

## Dodawanie stylu

1. Otwórz **Ustawienia → Style i skrypty użytkownika** i dotknij **Dodaj styl**.
2. Wpisz nazwę, a w polu **Wzorce hostów** podaj witryny, których dotyczy styl.
3. Napisz CSS lub wybierz **Importuj CSS**, aby wczytać plik.
4. Dotknij **Podgląd**, aby wypróbować styl w bieżącej karcie, a potem go zapisz.

Ten przykład ukrywa obrazy w postach na X:

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Edytuj własny styl</h2>
    <p class="screenshot-card__body">
      Wybierz witryny, pomiń niektóre strony i sprawdź efekt.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/customization/style-editor.webp" width="1080" height="2220" alt="Edytor własnego stylu w Nora z polami na nazwę, wzorce hostów, wykluczone ścieżki i CSS" />
    </div>
  </figure>
</div>

## Wybór miejsca działania

Jeśli wpisujesz kilka wartości, oddziel je przecinkami.

| **Wzorce hostów** | Co obejmuje |
| --- | --- |
| `reddit.com` | `reddit.com`. Style działają też na `www.reddit.com`, ale skrypty nie. |
| `*.reddit.com` | Każdą subdomenę, np. `www.reddit.com` i `old.reddit.com` |

Aby pominąć niektóre strony tych witryn, użyj pola **Wyklucz ścieżki**. Nora porównuje każdą wartość z całą ścieżką i zapytaniem w adresie, a `*` zastępuje dowolny tekst:

| **Wyklucz ścieżki** | Co pomija |
| --- | --- |
| `/groups/*` | Każdą stronę w `/groups/` |
| `*search_results*` | Każdą stronę, która ma `search_results` w ścieżce lub zapytaniu |

## Dodawanie skryptu

Na tej samej stronie dotknij **Dodaj skrypt**. Skrypt uruchamia się raz przy każdym wczytaniu pasującej strony. Dotknij **Uruchom**, aby wypróbować go w bieżącej karcie.

Opcja **Przypnij do paska narzędzi** dodaje na pasującej witrynie przycisk skryptu do paska narzędzi, dzięki czemu możesz go uruchomić, gdy jest potrzebny.

Możesz też zaimportować plik userscript. Nora odczytuje z niego nazwę, witryny z `@match` i `@include` oraz wykluczenia. Z `@match` używa tylko części dotyczącej witryny, bez ścieżki. Nie udostępnia funkcji `GM_`, których potrzebują niektóre takie skrypty, więc mogą one nie działać.

Jeśli skrypt działa dalej, gdy przechodzisz między stronami witryny, może wywołać `noraUserScript.isExcluded()`, aby sprawdzić, czy ma się wstrzymać na bieżącej stronie.

Skrypt może odczytywać i zmieniać wszystko w witrynach, których dotyczy, także na Twoim koncie. Dodawaj tylko skrypty, którym ufasz.

## Gdy coś przestanie działać

Witryny często się zmieniają i styl lub skrypt może wtedy przestać działać. Wyłączaj style i skrypty po kolei, aby znaleźć przyczynę. Najłatwiej poprawia się krótkie reguły dla jednej witryny.
