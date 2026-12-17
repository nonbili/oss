---
title: 'Nora 0.9.9 Menghadirkan Tab dalam Jangkauan Ibu Jari di Android'
description: 'Beralih tab dari bagian bawah layar, lewati halaman tertentu di gaya dan skrip kustom, serta cari di Xueqiu dari tab baru.'
date: 2026-12-17
product: nora
---

Ketuk jumlah tab di ponsel Android dan daftar tab Anda akan muncul dari bagian bawah layar. Nora membuka daftar tersebut tepat di tab Anda saat ini, dengan **+** dan **Tutup Semua** selalu terlihat saat Anda menggulir. Ketuk tab untuk beralih, atau geser ke bawah dari bagian atas daftar untuk menutupnya.

![Pengalih tab Android Nora yang menampilkan Wikipedia, GitHub, dan tab Nonbili OSS yang dipilih dalam lembar di bagian bawah layar](/blog/nora-0-9-9/tab-switcher.webp "Tab saat ini disorot dalam daftar.")

Ingin pintasan tab baru juga mudah dijangkau? Aktifkan **Mode satu tangan** di **Pengaturan → Tampilan → Bilah alat**. Pengaturan ini sebelumnya berada di pengalih tab. Kini pengaturan ini memindahkan pintasan ke arah bawah tanpa membatasi tinggi daftar tab.

## Lewati Halaman Tertentu di Gaya dan Skrip Kustom

Gaya kustom yang membuat artikel lebih mudah dibaca terkadang juga mempersempit halaman grup dan hasil pencarian menjadi kolom yang sempit. Kini Anda bisa membiarkan halaman-halaman tersebut tetap seperti aslinya.

Buka gaya tersebut di **Pengaturan → Gaya & Skrip Pengguna** lalu masukkan `/groups/*, *search_results*` di **Kecualikan jalur**. Nora memeriksa setiap pola yang dipisahkan koma terhadap jalur dan string kueri halaman. Tanda `*` cocok dengan teks apa pun.

- `/groups/*` melewati setiap halaman di bawah `/groups/`, seperti `/groups/42/`.
- `*search_results*` melewati halaman apa pun yang memuat `search_results` di mana saja dalam jalur atau kuerinya, seperti `/browse?view=search_results`.

![Editor gaya kustom Nora dengan example.com di Glob host dan /groups/\*, \*search_results\* di Kecualikan jalur](/blog/nora-0-9-9/exclude-paths.webp "Pisahkan beberapa pengecualian dengan koma.")

Nora menghapus gaya saat Anda mengunjungi halaman yang dikecualikan dan menerapkannya kembali saat Anda meninggalkannya, meskipun situs berpindah halaman tanpa memuat ulang.

Skrip kustom memiliki kolom **Kecualikan jalur** yang sama. Nora tidak akan menjalankan skrip di halaman yang dikecualikan. Jika skrip Anda tetap berjalan saat Anda berpindah antarhalaman, skrip dapat memanggil `noraUserScript.isExcluded()` untuk menentukan kapan harus dijeda.

Untuk gaya, memasukkan `example.com` di **Glob host** kini juga mencakup `www.example.com`. **Pratinjau** juga akan memberi peringatan jika gaya tidak akan tetap aktif karena dinonaktifkan, host tidak cocok, atau halaman dikecualikan.

## Tambahkan Xueqiu ke Tab Baru

Anda dapat mengaktifkan pintasan dan pencarian secara terpisah. Keduanya nonaktif secara bawaan.

- Di **Pengaturan → Layanan**, aktifkan **Xueqiu** untuk menambahkannya ke pintasan tab baru Anda.
- Di **Pengaturan → Pencarian**, aktifkan **Xueqiu** untuk mencari di situs tersebut langsung dari tab baru.

## Perubahan Lainnya

- **X** — Jika pemblokiran iklan aktif, Nora kini menyaring iklan di klien web X versi baru maupun versi sebelumnya.
- **Android** — Di halaman dengan banyak gambar, menekan lama terkadang menyimpan gambar yang salah. Nora kini menyimpan gambar yang Anda sentuh.
- **iPadOS** — Bilah alat kini sejajar dengan kontrol jendela tanpa saling tumpang tindih.
- **Bahasa** — Bahasa Jepang, Belanda, Thai, dan Persia menambah dukungan Nora menjadi 26 bahasa. Rilis ini juga memperbaiki terjemahan yang sudah ada dan melengkapi bagian yang masih kurang. Pilih bahasa di **Pengaturan → Tampilan → Bahasa** atau [bantu menerjemahkan Nora di Weblate](https://hosted.weblate.org/projects/nora).

[Lihat perubahan di GitHub](https://github.com/nonbili/Nora/compare/v0.9.8...v0.9.9).

## Dapatkan Nora

[Instal atau perbarui Nora](/id/nora/install/), atau jelajahi [dokumentasi Nora](/id/nora/) untuk mempelajari lebih lanjut.
