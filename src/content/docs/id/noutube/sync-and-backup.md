---
title: Sinkronisasi dan Cadangan
description: Apa yang disinkronkan NouTube antarperangkat, apa yang tetap di perangkat Anda, dan cara mencadangkan serta memulihkan pengaturan.
sidebar:
  order: 8.5
---
Simpan file cadangan secara gratis, atau gunakan paket berbayar opsional NouTube untuk menyinkronkan perangkat Anda. Keduanya tidak menyertakan login Anda, jadi Anda perlu masuk lagi ke akun Anda di perangkat baru.

## Yang Disertakan

Cadangan terdiri dari dua file, satu untuk pustaka dan satu untuk pengaturan.

| | Cadangan | Sinkronisasi |
| --- | --- | --- |
| Pustaka dan folder | File pustaka | Ya |
| Pengaturan | File pengaturan | Ya |
| Gaya dan skrip kustom | File pengaturan | Ya |
| Daftar blokir | File pengaturan | Tidak |
| Riwayat tontonan | Tidak | Tidak |
| Antrean | Tidak | Tidak |
| File yang diunduh dan folder unduhan | Tidak | Tidak |
| Nama pengguna dan kata sandi proksi | Tidak | Tidak |

Channel di **Feed** berasal dari pustaka Anda, jadi ikut berpindah bersamanya.

## Buat Cadangan

**Pengaturan → Impor & ekspor**:

- **Ekspor bookmark ke file CSV** menyimpan pustaka beserta foldernya.
- **Ekspor pengaturan** menyimpan pengaturan, daftar blokir, gaya, dan skrip dalam satu file JSON.

![Halaman impor dan ekspor NouTube dengan tiga opsi impor dan dua opsi ekspor](/screenshots/noutube/sync-and-backup/import-export.webp "Ekspor kedua file untuk mencadangkan pustaka dan pengaturan.")

## Pulihkan Cadangan

Di halaman yang sama, gunakan opsi yang sesuai dengan filenya:

- **Impor daftar tautan** menerima file CSV. Isinya **ditambahkan** ke pustaka Anda.
- **Impor pengaturan** menerima file JSON. Pengaturan, daftar blokir, gaya, dan skrip Anda saat ini **diganti**.

NouTube memperingatkan Anda jika file berisi skrip kustom yang aktif. Impor hanya file yang Anda percayai.

Untuk membawa langganan dan playlist dari akun Google, lihat [Pindahkan Langganan YouTube Anda](/id/noutube/library/#pindahkan-langganan-youtube-anda).

## Sinkronkan Perangkat Anda

Buka **Pengaturan → Sinkronisasi** dan masuk ke akun NouTube. **Paket saat ini** menunjukkan apakah paket Anda mencakup sinkronisasi. Lalu masuk ke akun yang sama di perangkat Anda yang lain. Ketuk **Login NouTube** untuk masuk. Ini adalah akun NouTube, bukan akun Google Anda.

Perubahan dari semua perangkat Anda digabungkan. Jika dua perangkat mengubah hal yang sama, NouTube mempertahankan perubahan yang sudah disinkronkan dan menyimpan salinan versi perangkat ini. Anda dapat memulihkan salinan itu dari halaman **Sinkronisasi**.

## Beralih ke Akun Sinkronisasi Lain

Jika perangkat ini memiliki data dari akun NouTube yang berbeda, sinkronisasi dijeda sampai Anda memilih:

- **Gunakan data akun ini:** Ganti data yang ada di perangkat ini.
- **Gabungkan perangkat ini ke akun:** Tambahkan data yang hanya ada di perangkat ini ke akun.

Apa pun pilihan Anda, NouTube menyimpan cadangan perangkat ini terlebih dahulu. Untuk menyimpannya sebagai file, ketuk **Ekspor data sebelum pengalihan**.

Untuk mengetahui cara NouTube menangani data Anda, baca [kebijakan privasi](https://inks.page/p/privacy).
