---
title: Gaya dan Skrip Kustom
description: Sembunyikan bagian tertentu dari situs media sosial, dan tambahkan CSS serta JavaScript Anda sendiri di Nora.
sidebar:
  order: 8
---
Nora memiliki sakelar untuk menyembunyikan gangguan yang umum. Anda juga dapat menambahkan CSS dan JavaScript sendiri ke situs mana pun.

## Gunakan Opsi Bawaan

Buka **Pengaturan → Layanan**. Opsi untuk setiap situs muncul di bawah namanya:

- **Facebook:** Sembunyikan umpan.
- **Reddit:** Sembunyikan postingan game, atau buka Reddit versi lama di Android dan iOS.
- **X:** Sembunyikan tab linimasa beranda, Grok, rekomendasi, atau jumlah interaksi. Anda juga dapat memulai dari **Mengikuti** dan menampilkan hasil pencarian terbaru lebih dulu.

Saat Nora dipasang, hanya **Sembunyikan bilah nav bawah X saat menggulir** yang aktif. Di sini Anda juga dapat menonaktifkan situs untuk menghapusnya dari halaman tab baru.

![Pengaturan Layanan Nora yang menampilkan sakelar untuk X, termasuk Sembunyikan antarmuka Grok di X dan Sembunyikan jumlah interaksi di X](/screenshots/nora/customization/services.webp "Opsi untuk setiap situs. X punya paling banyak.")
![Halaman Gaya & Skrip Pengguna Nora dengan contoh gaya dan skrip kustom, masing-masing dengan sakelar](/screenshots/nora/customization/styles.webp "Aktifkan atau nonaktifkan gaya dan skrip Anda sendiri.")

## Tambahkan Gaya

1. Buka **Pengaturan → Gaya & Skrip Pengguna** dan ketuk **Tambahkan gaya**.
2. Masukkan nama dan situs yang dituju di **Glob host**.
3. Tulis CSS Anda, atau pilih **Impor CSS** untuk memuat file.
4. Ketuk **Pratinjau** untuk mencobanya di tab saat ini, lalu simpan.

Misalnya, kode ini menyembunyikan gambar dalam postingan di X:

```css
[data-testid="tweetPhoto"] {
  display: none !important;
}
```

![Editor gaya kustom Nora dengan kolom untuk nama, glob host, jalur yang dikecualikan, dan CSS](/screenshots/nora/customization/style-editor.webp "Pilih situs, lewati beberapa halaman, dan pratinjau hasilnya.")

## Tentukan Tempat Penerapannya

Pisahkan beberapa entri dengan koma.

| **Glob host** | Cocok dengan |
| --- | --- |
| `reddit.com` | `reddit.com`. Gaya juga berlaku di `www.reddit.com`, tetapi skrip tidak. |
| `*.reddit.com` | Semua subdomain, seperti `www.reddit.com` dan `old.reddit.com` |

Untuk melewati beberapa halaman di situs tersebut, gunakan **Kecualikan jalur**. Nora membandingkan setiap entri dengan seluruh jalur dan kueri alamat, dan `*` cocok dengan apa saja:

| **Kecualikan jalur** | Melewati |
| --- | --- |
| `/groups/*` | Semua halaman di bawah `/groups/` |
| `*search_results*` | Halaman apa pun yang memuat `search_results` di jalur atau kuerinya |

## Tambahkan Skrip

Ketuk **Tambahkan skrip** di halaman yang sama. Skrip berjalan satu kali setiap kali halaman yang cocok dimuat. Ketuk **Jalankan** untuk mencobanya di tab saat ini.

**Sematkan ke bilah alat** menambahkan tombol untuk skrip ke bilah alat di situs yang cocok, sehingga Anda dapat menjalankannya saat diperlukan.

Anda juga dapat mengimpor file userscript. Nora membaca nama, situs `@match` dan `@include`, serta pengecualiannya. Dari `@match`, Nora hanya memakai bagian situsnya, bukan jalurnya. Nora tidak menyediakan fungsi `GM_` yang dibutuhkan sebagian userscript, jadi skrip tersebut mungkin tidak berfungsi.

Jika skrip terus berjalan saat Anda menjelajahi sebuah situs, skrip itu dapat memanggil `noraUserScript.isExcluded()` untuk memeriksa apakah perlu berhenti sejenak di halaman saat ini.

Skrip dapat membaca dan mengubah semua hal di situs yang cocok, termasuk akun Anda di sana. Tambahkan hanya skrip yang Anda percayai.

## Jika Ada yang Berhenti Berfungsi

Situs sering berubah, dan gaya atau skrip bisa rusak karenanya. Nonaktifkan gaya dan skrip Anda satu per satu untuk menemukan penyebabnya. Aturan pendek untuk satu situs paling mudah diperbaiki.
