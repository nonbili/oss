---
title: "NouTube 0.7.12 pozwala zmieniać kolejność przycisków odtwarzania na Androidzie"
description: "Ustaw przyciski odtwarzania tam, gdzie chcesz na Androidzie, zachowuj okładki w pobranych plikach Opus i wybieraj spośród 26 języków aplikacji."
date: 2026-12-06
product: noutube
---

W NouTube 0.7.12 możesz umieścić **Prędkość odtwarzania** i **Jakość wideo** na początku paska narzędzi Androida, aby były zawsze pod ręką podczas oglądania. Aktualizacja dodaje także okładki do pobieranych plików Opus na Androidzie i rozszerza NouTube do 26 języków.

## Miej przyciski odtwarzania pod ręką

Na Androidzie otwórz **Ustawienia → Wygląd → Przyciski paska narzędzi**. Przeciągnij **Prędkość odtwarzania** i **Jakość wideo** na górę listy, aby pojawiały się jako pierwsze na pasku narzędzi podczas oglądania wideo. Z tej samej listy można zmienić kolejność przycisków **Wyłącznik czasowy**, **Kolejka** oraz **Przypięte skrypty**.

Przesuń palcem w bok po pasku narzędzi, aby dotrzeć do kolejnych przycisków. Zanikająca krawędź wskazuje, że można przewinąć dalej. Domyślnie przyciski odtwarzania znajdują się na końcu, dzięki czemu przyciski nawigacji pozostają na swoim miejscu, gdy przyciski odtwarzania pojawiają się i znikają.

![Ustawienia Wyglądu na Androidzie z włączoną Prędkością odtwarzania i Jakością wideo w dwóch pierwszych wierszach w sekcji Przyciski paska narzędzi oraz uchwytami przeciągania po prawej](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "Przeciągnij Prędkość odtwarzania i Jakość wideo na górę sekcji Przyciski paska narzędzi.")
![Strona odtwarzania NouTube z filmem Big Buck Bunny w orientacji pionowej, z prędkością 1x i jakością Auto na początku paska narzędzi oraz zanikającą krawędzią nad przewijanymi przyciskami](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "Prędkość i jakość pojawiają się jako pierwsze na pasku narzędzi strony odtwarzania, a zanikająca krawędź informuje o kolejnych przyciskach do przewinięcia.")

## Zachowaj okładkę w pobranych plikach Opus

Gdy pobierasz dźwięk w formacie Opus na Androidzie, NouTube zapisuje metadane utworu oraz miniaturę wideo w pliku `.opus`. Kompatybilny odtwarzacz audio wyświetli tytuł i okładkę po otwarciu pliku.

![Odtwarzacz audio VLC wyświetlający pobrany lokalnie plik Opus z Big Buck Bunny wraz z osadzoną miniaturą, tytułem utworu i tagiem wykonawcy Blender](/blog/noutube-0-7-12/android-opus-cover-art.webp "Otwarcie pobranego pliku .opus w VLC pokazuje osadzoną okładkę i metadane utworu.")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Filtruj wpisy społeczności według kanału

Jeśli już blokujesz dany kanał, NouTube ukrywa teraz w Twoim kanale YouTube nie tylko jego filmy, ale także wpisy społeczności i ankiety. Twoje istniejące wpisy kanałów działają automatycznie. Aby dodać kolejny kanał, otwórz **Ustawienia → Lista zablokowanych → Kanały** i wpisz nazwę kanału, identyfikator lub adres URL.

## Wybieraj spośród 26 języków

NouTube obsługuje teraz język arabski, estoński, grecki, koreański, łotewski, niderlandzki, szwedzki, tajski i węgierski. Wybierz język aplikacji w **Ustawienia → Wygląd → Język**. Aktualizacja uzupełnia także brakujące tłumaczenia dla już obsługiwanych języków.

Możesz pomóc ulepszać tłumaczenia na [Weblate](https://hosted.weblate.org/projects/noutube).

## Inne poprawki

- Opcja **Ukryj przycisk Zapytaj Gemini** nie ukrywa już przycisków „To mi się podoba” i „Nie podoba mi się” w YouTube.
- Na Androidzie odtwarzacz YouTube bezpośrednio obsługuje gest przesunięcia do pełnego ekranu, co zmniejsza konflikty gestów.
- Tekst wpisywany w oknach dialogowych plików cookie i wyłącznika czasowego jest ponownie widoczny.
- Opcja **Zachowaj w Zdjęciach** nie powoduje już awarii na iOS, a pasek narzędzi NouTube nie zachodzi na elementy sterujące oknem na iPadzie.

[Zainstaluj lub zaktualizuj NouTube](/pl/noutube/install/) lub [zobacz v0.7.12 na GitHubie](https://github.com/nonbili/NouTube/releases/tag/v0.7.12).
