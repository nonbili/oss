---
title: 'Nora 0.9.9 przenosi karty w zasięg kciuka na Androidzie'
description: 'Przełączaj karty u dołu ekranu, pomijaj wybrane strony w stylach i skryptach użytkownika oraz przeszukuj Xueqiu z nowej karty.'
date: 2026-12-17
product: nora
---

Stuknij licznik kart na telefonie z Androidem, a lista kart wysunie się z dołu ekranu. Nora otwiera listę na bieżącej karcie, a przyciski **+** i **Zamknij wszystkie** pozostają widoczne podczas przewijania. Stuknij kartę, aby się na nią przełączyć, lub przesuń palcem w dół od górnej krawędzi listy, aby ją zamknąć.

![Przełącznik kart Nory na Androidzie wyświetlający Wikipedię, GitHub i zaznaczoną kartę Nonbili OSS w arkuszu u dołu ekranu](/blog/nora-0-9-9/tab-switcher.webp "Bieżąca karta jest podświetlona na liście.")

Chcesz mieć w zasięgu ręki również skróty na stronie nowej karty? Włącz **Tryb obsługi jedną ręką** w **Ustawienia → Wygląd → Pasek narzędzi**. To ustawienie znajdowało się wcześniej w przełączniku kart. Teraz przesuwa ono skróty w stronę dolnej krawędzi ekranu bez ograniczania wysokości listy kart.

## Pomijaj wybrane strony w stylach i skryptach użytkownika

Styl użytkownika, który ułatwia czytanie artykułów, może jednocześnie zwężać strony grup i wyniki wyszukiwania do wąskiej kolumny. Teraz możesz pominąć takie strony.

Otwórz styl w **Ustawienia → Style i skrypty użytkownika** i wpisz `/groups/*, *search_results*` w polu **Wykluczone ścieżki**. Nora porównuje każdy rozdzielony przecinkiem wzorzec ze ścieżką i parametrami zapytania strony. Znak `*` dopasowuje dowolny ciąg znaków.

- `/groups/*` pomija każdą stronę w obrębie `/groups/`, na przykład `/groups/42/`.
- `*search_results*` pomija każdą stronę zawierającą `search_results` w dowolnym miejscu ścieżki lub zapytania, na przykład `/browse?view=search_results`.

![Edytor stylów użytkownika Nory z example.com w polu Wzorce hostów oraz /groups/\*, \*search_results\* w polu Wykluczone ścieżki](/blog/nora-0-9-9/exclude-paths.webp "Wiele wyjątków oddzielaj przecinkiem.")

Nora usuwa styl po przejściu na wykluczoną stronę i ponownie go nakłada po jej opuszczeniu, nawet jeśli witryna zmienia podstrony bez przeładowywania.

Skrypty użytkownika mają takie samo pole **Wykluczone ścieżki**. Nora nie uruchomi skryptu na wykluczonej stronie. Jeśli skrypt działa dalej podczas przechodzenia między podstronami, może wywołać `noraUserScript.isExcluded()`, aby zdecydować, kiedy wstrzymać działanie.

W przypadku stylów wpisanie `example.com` w polu **Wzorce hostów** obejmuje teraz także `www.example.com`. **Podgląd** ostrzega również, jeśli styl nie pozostanie aktywny, ponieważ jest wyłączony, host nie pasuje lub strona jest wykluczona.

## Dodaj Xueqiu do nowej karty

Skrót i wyszukiwanie można włączyć osobno. Obie opcje są domyślnie wyłączone.

- W **Ustawienia → Usługi** włącz **Xueqiu**, aby dodać go do skrótów na stronie nowej karty.
- W **Ustawienia → Wyszukiwanie** włącz **Xueqiu**, aby przeszukiwać serwis bezpośrednio z nowej karty.

## Co jeszcze się zmieniło

- **X** — Gdy blokowanie reklam jest włączone, Nora odfiltrowuje teraz reklamy zarówno w nowej, jak i poprzedniej wersji internetowego klienta X.
- **Android** — Na stronach z wieloma obrazami długie naciśnięcie mogło zapisać niewłaściwy z nich. Nora zapisuje teraz obraz, którego dotkniesz.
- **iPadOS** — Pasek narzędzi wyrównuje się teraz z przyciskami sterowania oknem i już na nie nie nachodzi.
- **Języki** — Japoński, niderlandzki, tajski i perski zwiększają liczbę obsługiwanych języków Nory do 26. To wydanie poprawia też istniejące tłumaczenia i uzupełnia brakujące. Wybierz język w **Ustawienia → Wygląd → Język** lub [pomóż tłumaczyć Norę w serwisie Weblate](https://hosted.weblate.org/projects/nora).

[Zobacz zmiany na GitHubie](https://github.com/nonbili/Nora/compare/v0.9.8...v0.9.9).

## Pobierz Norę

[Zainstaluj lub zaktualizuj Norę](/pl/nora/install/) albo zapoznaj się z [dokumentacją Nory](/pl/nora/).
