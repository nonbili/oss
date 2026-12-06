---
title: "NouTube 0.7.12 Memungkinkan Pengaturan Ulang Kontrol Pemutaran di Android"
description: "Tempatkan kontrol pemutaran di posisi yang Anda inginkan di Android, simpan gambar sampul pada unduhan Opus, dan pilih dari 26 bahasa aplikasi."
date: 2026-12-06
product: noutube
---

Di NouTube 0.7.12, Anda dapat menempatkan **Kecepatan pemutaran** dan **Kualitas video** di bagian depan bilah alat Android agar mudah dijangkau saat menonton. Pembaruan ini juga menambahkan gambar sampul ke unduhan Opus di Android dan menghadirkan 26 bahasa di NouTube.

## Letakkan Kontrol Pemutaran dalam Jangkauan

Di Android, buka **Pengaturan → Tampilan → Tombol bilah alat**. Seret **Kecepatan pemutaran** dan **Kualitas video** ke bagian atas daftar agar keduanya tampil pertama di bilah alat saat Anda menonton video. **Pengatur waktu tidur**, **Antrean**, dan **Skrip yang disematkan** juga dapat diatur ulang dari daftar yang sama.

Geser ke samping pada bilah alat untuk menjangkau tombol lainnya. Tepi yang memudar menunjukkan masih ada tombol lain yang dapat digulir. Secara bawaan, kontrol pemutaran berada di bagian akhir agar tombol navigasi Anda tetap di tempatnya saat kontrol pemutaran muncul dan menghilang.

![Pengaturan Tampilan Android dengan Kecepatan pemutaran dan Kualitas video diaktifkan di dua baris pertama di bawah Tombol bilah alat, beserta pegangan seret di sisi kanan](/blog/noutube-0-7-12/android-playback-toolbar-settings.webp "Seret Kecepatan pemutaran dan Kualitas video ke bagian atas Tombol bilah alat.")
![Halaman tonton NouTube yang memutar Big Buck Bunny dalam mode potret, dengan kecepatan 1x dan kualitas Otomatis di awal bilah alat serta efek pudar di ujung tombol yang dapat digulir](/blog/noutube-0-7-12/android-playback-toolbar-watch.webp "Kecepatan dan kualitas tampil pertama di bilah alat halaman tonton, dengan tepi memudar yang menunjukkan masih ada tombol lain untuk digulir.")

## Simpan Gambar Sampul di Unduhan Opus

Saat Anda mengunduh audio dalam format Opus di Android, NouTube menyematkan metadata trek dan gambar mini video ke dalam file `.opus`. Pemutar audio yang kompatibel dapat menampilkan judul dan gambar sampul saat Anda membuka file tersebut.

![Pemutar audio VLC menampilkan file Opus Big Buck Bunny yang diunduh secara lokal beserta gambar mini yang disematkan, judul trek, dan tag artis Blender](/blog/noutube-0-7-12/android-opus-cover-art.webp "Membuka file .opus yang diunduh di VLC menampilkan gambar sampul dan metadata trek yang disematkan.")

*Big Buck Bunny* © 2008 Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Filter Postingan Komunitas berdasarkan Channel

Jika Anda sudah memblokir sebuah channel, NouTube kini menyembunyikan postingan komunitas dan polling dari channel tersebut di feed YouTube Anda selain videonya. Entri channel yang sudah ada berlaku secara otomatis. Untuk menambahkan channel lain, buka **Pengaturan → Daftar blokir → Channel** lalu masukkan nama, handle, atau URL channel.

## Pilih dari 26 Bahasa

NouTube kini mendukung bahasa Arab, Belanda, Estonia, Yunani, Hungaria, Korea, Latvia, Swedia, dan Thai. Pilih bahasa aplikasi Anda di **Pengaturan → Tampilan → Bahasa**. Pembaruan ini juga melengkapi terjemahan yang masih kurang untuk bahasa yang sudah ada.

Anda dapat membantu meningkatkan terjemahan di [Weblate](https://hosted.weblate.org/projects/noutube).

## Perbaikan Lainnya

- **Sembunyikan tombol Ask Gemini** kini tetap menampilkan tombol Suka dan Tidak Suka di YouTube.
- Di Android, pemutar YouTube menangani gestur geser ke layar penuh secara langsung, sehingga mengurangi konflik gestur.
- Teks kembali terlihat saat Anda mengetik di dialog cookie dan pengatur waktu tidur.
- **Simpan ke Foto** tidak lagi mengalami crash di iOS, dan bilah alat NouTube tidak lagi tumpang tindih dengan kontrol jendela di iPad.

[Pasang atau perbarui NouTube](/id/noutube/install/) atau [lihat v0.7.12 di GitHub](https://github.com/nonbili/NouTube/releases/tag/v0.7.12).
