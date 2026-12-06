---
title: "NouTube 0.7.12 muudab Androidi taasesituse juhtnupud ümberjärjestatavaks"
description: "Paiguta taasesituse juhtnupud Androidis just sinna, kuhu soovid, säilita kaanepilt Opus-allalaadimistes ja vali 26 rakenduse keele seast."
date: 2026-12-06
product: noutube
---

Versioonis NouTube 0.7.12 saad paigutada **Taasesituse kiiruse** ja **Video kvaliteedi** Androidi tööriistariba algusesse, et need oleksid vaatamise ajal kohe käeulatuses. Uuendus lisab ka Androidi Opus-allalaadimistele kaanepildid ja toob NouTube'i kokku 26 keelt.

## Paiguta taasesituse juhtnupud käeulatusse

Ava Androidis **Seaded → Välimus → Tööriistariba nupud**. Lohista **Taasesituse kiirus** ja **Video kvaliteet** loendi tippu, et need oleksid video vaatamisel tööriistaribal esimesed. Samast loendist saab ümber järjestada ka **Unetaimeri**, **Järjekorra** ja **Kinnitatud skriptid**.

Rohkemate nuppudeni jõudmiseks libista tööriistaribal küljele. Hajuv serv näitab, kui on veel nuppe, kuhu kerida. Vaikimisi asuvad taasesituse juhtnupud lõpus, et sinu navigeerimisnupud püsiksid paigal, kui taasesituse juhtnupud ilmuvad ja kaovad.

![Androidi Välimuse seaded, kus Taasesituse kiirus ja Video kvaliteet on lubatud Tööriistariba nuppude esimesel kahel real, paremal lohistamispidemetega](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "Lohista Taasesituse kiirus ja Video kvaliteet Tööriistariba nuppude tippu.")
![NouTube'i vaatamisleht püstpaigutuses mängimas Big Buck Bunnyt, kus tööriistaribal on esimesena 1x kiirus ja automaatne kvaliteet ning keritavate nuppude kohal hajuv serv](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "Kiirus ja kvaliteet ilmuvad vaatamislehe tööriistaribal esimesena ning hajuv serv näitab, et kerides leidub veel nuppe.")

## Säilita kaanepilt Opus-allalaadimistes

Kui laadid Androidis alla heli Opus-vormingus, manustab NouTube `.opus`-faili loo metaandmed ja video pisipildi. Ühilduv helipleier saab faili avamisel kuvada pealkirja ja kaanepildi.

![VLC helipleier kuvamas kohalikult alla laaditud Big Buck Bunny Opus-faili koos manustatud pisipildi, loo pealkirja ja Blenderi esitajasildiga](/blog/noutube-0-7-12/android-opus-cover-art.webp "Alla laaditud .opus-faili avamine VLC-s kuvab selle manustatud kaanepildi ja loo metaandmed.")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Filtreeri kogukonnapostitusi kanali järgi

Kui oled kanali juba blokeerinud, peidab NouTube nüüd sinu YouTube'i voost lisaks selle videotele ka kogukonnapostitused ja küsitlused. Sinu olemasolevad kanalikirjed rakenduvad automaatselt. Teise kanali lisamiseks ava **Seaded → Blokeerimisloend → Kanalid** ja sisesta kanali nimi, kasutajanimi või URL.

## Vali 26 keele seast

NouTube toetab nüüd araabia, hollandi, eesti, kreeka, ungari, korea, läti, rootsi ja tai keelt. Vali rakenduse keel menüüst **Seaded → Välimus → Keel**. See uuendus täiendab ka olemasolevate keelte puuduvaid tõlkeid.

Tõlgete parandamisel saad kaasa aidata platvormil [Weblate](https://hosted.weblate.org/projects/noutube).

## Muud parandused

- **Peida nupp „Ask Gemini“** jätab nüüd YouTube'i Meeldib ja Ei meeldi nupud nähtavaks.
- Androidis haldab YouTube'i pleier täisekraanile libistamist otse, vähendades žestikonflikte.
- Tekst on küpsiste ja unetaimeri dialoogides tippimisel taas nähtav.
- **Salvesta fotodesse** ei jookse iOS-is enam kokku ja NouTube'i tööriistariba ei kattu iPadis akna juhtnuppudega.

[Paigalda või uuenda NouTube](/et/noutube/install/) või [vaata versiooni v0.7.12 GitHubis](https://github.com/nonbili/NouTube/releases/tag/v0.7.12).
