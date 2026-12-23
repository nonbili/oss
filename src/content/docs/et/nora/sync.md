---
title: Sünkroonimine ja varundus
description: Mida Nora seadmete vahel sünkroonib, mis jääb sinu seadmesse ning kuidas seadistusi varundada ja taastada.
sidebar:
  order: 8.5
---
Salvesta varukoopia fail tasuta või kasuta seadmete sünkroonimiseks Nora valikulist tasulist paketti. Kumbki ei sisalda sinu sisselogimisi, seega pead uues seadmes oma kontodele uuesti sisse logima.

## Mida see hõlmab

| | Varundus | Sünkroonimine |
| --- | --- | --- |
| Seadistused ja profiilide nimed | Jah | Jah |
| Järjehoidjad | Jah | Jah |
| Kohandatud stiilid ja skriptid | Jah | Jah |
| Voo allikad ja ajajooned | Jah | Jah |
| Voo postitused ja salvestatud meedia | Ei | Ei |
| Sisselogimised ja küpsised | Ei | Ei |
| Proksiserveri kasutajanimi ja salasõna | Ei | Ei |
| Allalaadimiste kaust | Ei | Ei |
| Kasutuspiirangud | Ei | Ei |

## Varukoopia tegemine

Ava **Seadistused → Varundus** ja puuduta **Ekspordi seadistused**. Nora salvestab JSON-faili, mille saad alles hoida või teise seadmesse viia.

Kui soovid üle viia ainult voo allikad või kasutada neid mõnes teises rakenduses, [ekspordi need hoopis OPML-ina](/et/nora/feed/).

## Varukoopia taastamine

Puuduta samal lehel **Impordi seadistused** ja vali fail.

- Sinu praegused seadistused, järjehoidjad, stiilid ja skriptid **asendatakse**.
- Failis olevad voo allikad **lisatakse** olemasolevatele.

Nora hoiatab sind, kui failis on sisselülitatud kohandatud skripte. Impordi ainult faile, mida usaldad.

## Seadmete sünkroonimine

Ava **Seadistused → Sünkrooni** ja logi sisse Nora kontole. **Praegune teenusepakett** näitab, kas sinu pakett sisaldab sünkroonimist. Seejärel logi oma teistes seadmetes sisse samale kontole.

Kõigi seadmete muudatused liidetakse. Kui kaks seadet muudavad sama asja, jätab Nora alles juba sünkroonitud muudatuse ja salvestab selle seadme versioonist koopia. Koopia saad taastada lehelt **Sünkrooni**.

## Teisele sünkroonimiskontole üleminek

Kui selles seadmes on mõne teise Nora konto andmeid, peatub sünkroonimine, kuni teed valiku:

- **Kasuta selle konto andmeid:** Asenda selles seadmes olevad andmed.
- **Liida selle seadme andmed kontoga:** Lisa kontole see, mis on olemas ainult selles seadmes.

Nora teeb enne sellest seadmest varukoopia, olenemata sinu valikust.

Kuidas Nora sinu andmeid käitleb, loe [privaatsuspoliitikast](https://inks.page/p/privacy).
