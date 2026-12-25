---
title: Własne style i skrypty
description: Dodawaj w NouTube własny CSS i JavaScript do YouTube i YouTube Music.
sidebar:
  order: 8
---
NouTube ma przełączniki, które ukrywają Shorts, komentarze i inne elementy YouTube. Opisuje je strona [Odtwarzanie i oglądanie bez rozpraszania](/pl/noutube/playback/). Do wszystkiego innego możesz dodać własny CSS i JavaScript w sekcji **Ustawienia → Style i skrypty użytkownika**.

## Dodawanie stylu

1. Dotknij **Dodaj styl** i wpisz nazwę.
2. Napisz CSS lub dotknij przycisku folderu, aby wczytać plik.
3. Dotknij **Zapisz**.

Ten przykład sprawia, że miniatury filmów są czarno-białe:

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

Style działają zarówno w YouTube, jak i w YouTube Music. YouTube używa innych stron na telefonach i na komputerach, więc styl napisany dla jednych może nie działać na drugich.

## Dodawanie skryptu

1. Dotknij **Dodaj skrypt** i wpisz nazwę.
2. Napisz JavaScript lub dotknij przycisku folderu, aby wczytać plik.
3. Dotknij **Uruchom**, aby wypróbować skrypt na bieżącej stronie, a potem dotknij **Zapisz**.

Ten przykład przewija stronę z powrotem na górę:

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

Każdy skrypt ma dwie opcje:

- **Przypnij do paska narzędzi:** Dodaj przycisk do paska narzędzi, aby uruchamiać skrypt, gdy jest potrzebny. Jeśli przypniesz kilka skryptów, przycisk otworzy ich listę.
- **Uruchom na początku dokumentu:** Uruchamiaj skrypt, zanim strona zostanie zbudowana. Użyj tej opcji w skryptach, które muszą coś zmienić przed wczytaniem YouTube. Na komputerach nie jest jeszcze dostępna.

Włączone skrypty, także przypięte, uruchamiają się również przy każdym wczytaniu strony. Przejście z jednego filmu do drugiego zwykle nie wczytuje nowej strony, więc skrypt nie uruchomi się ponownie.

![Edytor własnego stylu w NouTube ze stylem o nazwie Gray thumbnails](/screenshots/noutube/customization/style-editor.webp "Styl potrzebuje tylko nazwy i odrobiny CSS.")
![Edytor własnego skryptu w NouTube ze skryptem o nazwie Back to top przypiętym do paska narzędzi](/screenshots/noutube/customization/script-editor.webp "Zanim zapiszesz skrypt, wypróbuj go przyciskiem „Uruchom”.")

## Importowanie userscriptu

Gdy wczytasz plik userscript, NouTube odczyta z niego nazwę i moment uruchomienia. Pomija reguły `@match`, więc skrypt działa zarówno w YouTube, jak i w YouTube Music. Nie udostępnia funkcji `GM_`, których potrzebują niektóre takie skrypty, więc mogą one nie działać.

Skrypt może odczytywać i zmieniać wszystko w YouTube, także na Twoim koncie, jeśli korzystasz z YouTube po zalogowaniu. Dodawaj tylko skrypty, którym ufasz.

## Kopia zapasowa stylów i skryptów

Opcja **Eksportuj ustawienia** w sekcji **Ustawienia → Import i eksport** zapisuje style i skrypty razem z ustawieniami. Zobacz stronę [Synchronizacja i kopia zapasowa](/pl/noutube/sync-and-backup/).

## Gdy coś przestanie działać

YouTube często się zmienia i styl lub skrypt może wtedy przestać działać. Użyj przełączników w sekcji **Style i skrypty użytkownika**, aby wyłączać je po kolei i znaleźć przyczynę. Najłatwiej poprawia się krótkie reguły.
