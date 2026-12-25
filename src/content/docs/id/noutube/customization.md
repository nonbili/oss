---
title: Gaya dan Skrip Kustom
description: Tambahkan CSS dan JavaScript Anda sendiri ke YouTube dan YouTube Music di NouTube.
sidebar:
  order: 8
---
NouTube memiliki sakelar untuk menyembunyikan Shorts, komentar, dan bagian lain dari YouTube. Lihat penjelasannya di [Pemutaran dan Tampilan Bebas Gangguan](/id/noutube/playback/). Untuk hal lainnya, Anda dapat menambahkan CSS dan JavaScript sendiri di **Pengaturan → Gaya & Skrip Pengguna**.

## Tambahkan Gaya

1. Ketuk **Tambah gaya** dan masukkan nama.
2. Tulis CSS Anda, atau ketuk tombol folder untuk memuat file.
3. Ketuk **Simpan**.

Misalnya, kode ini membuat thumbnail video menjadi abu-abu:

```css
img[src*="ytimg.com/vi"] {
  filter: grayscale(1);
}
```

Gaya berlaku di YouTube maupun YouTube Music. YouTube memakai halaman yang berbeda di ponsel dan komputer, jadi gaya yang ditulis untuk salah satunya mungkin tidak berfungsi di yang lain.

## Tambahkan Skrip

1. Ketuk **Tambah skrip** dan masukkan nama.
2. Tulis JavaScript Anda, atau ketuk tombol folder untuk memuat file.
3. Ketuk **Jalankan** untuk mencobanya di halaman saat ini, lalu ketuk **Simpan**.

Misalnya, kode ini menggulir kembali ke bagian atas halaman:

```js
window.scrollTo({ top: 0, behavior: 'smooth' })
```

Ada dua opsi untuk setiap skrip:

- **Sematkan ke toolbar:** Tambahkan tombol ke bilah alat agar Anda dapat menjalankan skrip saat diperlukan. Jika Anda menyematkan beberapa skrip, tombol ini membuka daftar.
- **Jalankan saat dokumen dimulai:** Jalankan skrip sebelum halaman dibangun. Gunakan ini untuk skrip yang perlu mengubah sesuatu sebelum YouTube dimuat. Opsi ini belum tersedia di desktop.

Skrip yang aktif juga berjalan setiap kali halaman dimuat, termasuk yang disematkan. Berpindah dari satu video ke video lain biasanya tidak memuat halaman baru, jadi skrip tidak akan berjalan lagi.

![Editor gaya kustom NouTube dengan gaya bernama Gray thumbnails](/screenshots/noutube/customization/style-editor.webp "Gaya hanya memerlukan nama dan sedikit CSS.")
![Editor skrip kustom NouTube dengan skrip bernama Back to top yang disematkan ke bilah alat](/screenshots/noutube/customization/script-editor.webp "Coba skrip dengan Jalankan sebelum menyimpannya.")

## Impor Userscript

Saat Anda memuat file userscript, NouTube membaca nama dan waktu skrip itu harus dijalankan. NouTube mengabaikan aturan `@match`, jadi skrip berjalan di YouTube maupun YouTube Music. NouTube tidak menyediakan fungsi `GM_` yang dibutuhkan sebagian userscript, jadi skrip tersebut mungkin tidak berfungsi.

Skrip dapat membaca dan mengubah semua hal di YouTube, termasuk akun Anda jika Anda sudah masuk. Tambahkan hanya skrip yang Anda percayai.

## Cadangkan Gaya dan Skrip Anda

**Ekspor pengaturan** di **Pengaturan → Impor & ekspor** menyimpan gaya dan skrip bersama pengaturan Anda. Lihat [Sinkronisasi dan Cadangan](/id/noutube/sync-and-backup/).

## Jika Ada yang Berhenti Berfungsi

YouTube sering berubah, dan gaya atau skrip bisa rusak karenanya. Gunakan sakelar di **Gaya & Skrip Pengguna** untuk menonaktifkannya satu per satu dan menemukan penyebabnya. Aturan pendek paling mudah diperbaiki.
