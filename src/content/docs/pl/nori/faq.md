---
title: FAQ
description: Często zadawane pytania dotyczące Nori.
sidebar:
  order: 9
---

## Jak zapisać linki w Nori z przeglądarki mobilnej?

Użyj standardowego systemowego menu udostępniania:

1. W przeglądarce (Chrome, Firefox, Safari, Brave itp.) dotknij **Udostępnij**.
2. Wybierz **Nori** z listy aplikacji.
3. Wybierz listę docelową, na której chcesz zapisać link, lub włącz opcję **Szybkie zapisywanie udostępnionych linków** w ustawieniach, aby zapisywać bezpośrednio na wyznaczonej liście bez potwierdzenia.

## Czy mogę otwierać zakładki bezpośrednio w aplikacji przeglądarki zamiast w karcie wewnątrz aplikacji?

Tak. Przejdź do **Ustawienia → Ogólne** i włącz opcję **Otwieraj linki w domyślnej przeglądarce**. Po włączeniu dotknięcie dowolnej zakładki natychmiast przekaże adres URL do domyślnej aplikacji przeglądarki w telefonie.

## Dlaczego nie widzę zapisanych wpisów z serwisów społecznościowych?

Zapisane wpisy są widoczne tylko wtedy, gdy opcja **Widok zakładek** w sekcji **Ustawienia → Wygląd** jest ustawiona na **Podgląd**. Jeśli wpis nadal wygląda jak zwykły link, [zapisz go samodzielnie](/pl/nori/saved-posts/).

## Jak zaimportować zakładki z przeglądarek na komputerze?

Wyeksportuj istniejące zakładki do pliku HTML:

- **Chrome / Brave / Edge**: Otwórz Menedżer zakładek (`Ctrl+Shift+O` lub `Cmd+Option+B`) → kliknij menu z trzema kropkami `⋮` → wybierz **Eksportuj zakładki**.
- **Firefox**: Otwórz Bibliotekę (`Ctrl+Shift+O` lub `Cmd+Shift+O`) → **Importowanie i kopie zapasowe** → **Eksportuj zakładki do pliku HTML…**.
- **Safari**: Plik → **Eksportuj zakładki…**.

Następnie w Nori przejdź do **Ustawienia → Zakładki → Importuj zakładki**, wybierz plik `.html`, a Nori zaimportuje wszystkie linki i foldery do odpowiednich list.

## Czy mogę tworzyć kopie zapasowe i przywracać zakładki?

Tak. W sekcji **Ustawienia → Zakładki**:

- **Eksport kopii zapasowej**: Zapisuje pełny plik kopii zapasowej JSON zawierający wszystkie listy, zakładki, tagi i ustawienia.
- **Przywróć kopię zapasową**: Przywraca dane z istniejącego pliku kopii zapasowej Nori.
- **Eksportuj HTML / zwykły tekst**: Tworzy plik HTML zgodny z przeglądarkami lub czytelną listę tekstową.

## Jak działa synchronizacja między wieloma urządzeniami?

Nori Sync łączy Twoje aplikacje mobilne, aplikacje desktopowe i rozszerzenia przeglądarki:

- Zakładki pozostają zapisane lokalnie na każdym urządzeniu, zapewniając pełną funkcjonalność offline.
- Po nawiązaniu połączenia zmiany synchronizują się płynnie między wszystkimi aktywnymi klientami.

## Czy rozszerzenie przeglądarki śledzi moją aktywność w sieci?

Nie. Nori nie monitoruje historii przeglądania. Rozszerzenie otrzymuje adresy URL tylko wtedy, gdy otworzysz wyskakujące okno i klikniesz przycisk zapisania bieżącej karty. Jeśli dodasz do zakładek wpis z serwisu społecznościowego, rozszerzenie pobierze też ten wpis, aby [zapisać kopię](/pl/nori/saved-posts/) na Twoim urządzeniu. Możesz to wyłączyć w ustawieniach.

## Gdzie mogę zgłosić problem lub zaproponować nową funkcję?

Cały rozwój i śledzenie problemów odbywa się w serwisie GitHub:

- [Zgłoszenia nonbili/Nori](https://github.com/nonbili/Nori/issues)
