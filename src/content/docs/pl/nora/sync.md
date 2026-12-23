---
title: Synchronizacja i kopia zapasowa
description: Co Nora synchronizuje między urządzeniami, co pozostaje na urządzeniu oraz jak zapisać i przywrócić ustawienia.
sidebar:
  order: 8.5
---
Zapisz bezpłatnie plik kopii zapasowej albo synchronizuj urządzenia w ramach opcjonalnego płatnego planu Nora. Żadna z tych metod nie obejmuje danych logowania, więc na nowym urządzeniu trzeba będzie ponownie zalogować się na konta.

## Co jest uwzględniane

| | Kopia zapasowa | Synchronizacja |
| --- | --- | --- |
| Ustawienia i nazwy profili | Tak | Tak |
| Zakładki | Tak | Tak |
| Własne style i skrypty | Tak | Tak |
| Źródła i osie czasu Feedu | Tak | Tak |
| Posty Feedu i zapisane multimedia | Nie | Nie |
| Dane logowania i pliki cookie | Nie | Nie |
| Nazwa użytkownika i hasło proxy | Nie | Nie |
| Folder pobierania | Nie | Nie |
| Limity użycia | Nie | Nie |

## Tworzenie kopii zapasowej

Otwórz **Ustawienia → Kopia zapasowa** i dotknij **Eksportuj ustawienia**. Nora zapisze plik JSON, który możesz zachować lub przenieść na inne urządzenie.

Aby przenieść tylko źródła Feedu lub użyć ich w innej aplikacji, [wyeksportuj je jako OPML](/pl/nora/feed/).

## Przywracanie kopii zapasowej

Na tej samej stronie dotknij **Importuj ustawienia** i wybierz plik.

- Bieżące ustawienia, zakładki, style i skrypty zostaną **zastąpione**.
- Źródła Feedu z pliku zostaną **dodane** do tych, które już masz.

Nora ostrzeże Cię, jeśli plik zawiera włączone własne skrypty. Importuj tylko pliki, którym ufasz.

## Synchronizowanie urządzeń

Otwórz **Ustawienia → Synchronizacja** i zaloguj się na konto Nora. Pozycja **Bieżący plan** pokazuje, czy Twój plan obejmuje synchronizację. Potem zaloguj się na to samo konto na pozostałych urządzeniach.

Zmiany ze wszystkich urządzeń są scalane. Jeśli dwa urządzenia zmienią to samo, Nora zachowa zmianę, która została już zsynchronizowana, i zapisze kopię wersji z tego urządzenia. Możesz ją przywrócić na stronie **Synchronizacja**.

## Przełączanie na inne konto synchronizacji

Jeśli na tym urządzeniu są dane z innego konta Nora, synchronizacja zostanie wstrzymana, dopóki nie wybierzesz:

- **Użyj danych z tego konta:** Zastąp dane na tym urządzeniu.
- **Scal to urządzenie z kontem:** Dodaj do konta to, co znajduje się tylko na tym urządzeniu.

Niezależnie od wyboru Nora najpierw zapisze kopię zapasową tego urządzenia.

Aby dowiedzieć się, jak Nora obchodzi się z Twoimi danymi, przeczytaj [politykę prywatności](https://inks.page/p/privacy).
