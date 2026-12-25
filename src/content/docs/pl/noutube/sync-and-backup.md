---
title: Synchronizacja i kopia zapasowa
description: Co NouTube synchronizuje między urządzeniami, co pozostaje na urządzeniu oraz jak zapisać i przywrócić ustawienia.
sidebar:
  order: 8.5
---
Zapisz bezpłatnie plik kopii zapasowej albo synchronizuj urządzenia w ramach opcjonalnego płatnego planu NouTube. Żadna z tych metod nie obejmuje danych logowania, więc na nowym urządzeniu trzeba będzie ponownie zalogować się na konta.

## Co jest uwzględniane

Kopia zapasowa to dwa pliki, jeden z biblioteką i jeden z ustawieniami.

| | Kopia zapasowa | Synchronizacja |
| --- | --- | --- |
| Biblioteka i foldery | Plik biblioteki | Tak |
| Ustawienia | Plik ustawień | Tak |
| Własne style i skrypty | Plik ustawień | Tak |
| Lista blokowania | Plik ustawień | Nie |
| Historia oglądania | Nie | Nie |
| Kolejka | Nie | Nie |
| Pobrane pliki i folder pobierania | Nie | Nie |
| Nazwa użytkownika i hasło proxy | Nie | Nie |

Kanały w sekcji **Aktualności** pochodzą z biblioteki, więc przenoszą się razem z nią.

## Tworzenie kopii zapasowej

**Ustawienia → Import i eksport**:

- **Eksportuj zakładki do pliku CSV** zapisuje bibliotekę razem z folderami.
- **Eksportuj ustawienia** zapisuje ustawienia, listę blokowania, style i skrypty w pliku JSON.

![Strona importu i eksportu NouTube z trzema opcjami importu i dwiema opcjami eksportu](/screenshots/noutube/sync-and-backup/import-export.webp "Wyeksportuj oba pliki, aby zachować bibliotekę i ustawienia.")

## Przywracanie kopii zapasowej

Na tej samej stronie użyj opcji pasującej do pliku:

- **Importuj listę linków** przyjmuje plik CSV. Jego pozycje są **dodawane** do biblioteki.
- **Ustawienia importu** przyjmuje plik JSON. Obecne ustawienia, lista blokowania, style i skrypty są **zastępowane**.

NouTube ostrzeże Cię, jeśli plik zawiera włączone własne skrypty. Importuj tylko pliki, którym ufasz.

Aby przenieść subskrypcje i playlisty z konta Google, zobacz [Przenoszenie subskrypcji z YouTube](/pl/noutube/library/#przenoszenie-subskrypcji-z-youtube).

## Synchronizowanie urządzeń

Otwórz **Ustawienia → Synchronizacja** i zaloguj się na konto NouTube. Pozycja **Aktualny plan** pokazuje, czy Twój plan obejmuje synchronizację. Potem zaloguj się na to samo konto na pozostałych urządzeniach. Aby się zalogować, dotknij **Login NouTube**. To konto NouTube, a nie Twoje konto Google.

Zmiany ze wszystkich urządzeń są scalane. Jeśli dwa urządzenia zmienią to samo, NouTube zachowa zmianę, która została już zsynchronizowana, i zapisze kopię wersji z tego urządzenia. Możesz ją przywrócić na stronie **Synchronizacja**.

## Przełączanie na inne konto synchronizacji

Jeśli na tym urządzeniu są dane z innego konta NouTube, synchronizacja zostanie wstrzymana, dopóki nie wybierzesz:

- **Użyj danych tego konta:** Zastąp dane na tym urządzeniu.
- **Scal dane z tego urządzenia z kontem:** Dodaj do konta to, co znajduje się tylko na tym urządzeniu.

Niezależnie od wyboru NouTube najpierw zapisze kopię zapasową tego urządzenia. Aby zapisać ją w plikach, dotknij **Eksportuj dane sprzed przełączenia**.

Aby dowiedzieć się, jak NouTube obchodzi się z Twoimi danymi, przeczytaj [politykę prywatności](https://inks.page/p/privacy).
