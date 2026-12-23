---
title: Privasi dan Pemblokiran
description: Pemblokiran iklan dan pelacak, pembersihan tautan, perlindungan kebocoran WebRTC, dan pengaturan proksi di Nora.
sidebar:
  order: 3.7
---
Secara default, Nora memblokir iklan dan pelacak, membersihkan tautan, dan mencegah kebocoran IP WebRTC. Penggunaan proksi bersifat opsional.

## Blokir Iklan dan Pelacak

**Aktifkan daftar blokir jaringan** di **Pengaturan → Preferensi** memblokir permintaan ke server iklan dan pelacakan yang dikenal. Fitur ini memakai EasyList, EasyPrivacy, dan daftar dari Brave, serta aktif secara default. Ketuk **Perbarui daftar blokir** untuk mendapatkan aturan terbaru.

Jika sebuah halaman tidak berfungsi, nonaktifkan **Blokir iklan di situs ini** di menu **⋮** halaman itu. Di desktop, opsi ini ada di menu tab. Pemblokiran tetap aktif untuk situs lain.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Preferensi</h2>
    <p class="screenshot-card__body">
      Pengaturan daftar blokir, WebRTC, dan proksi ada di bagian akhir halaman.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/blocklist.webp" width="1080" height="2220" alt="Preferensi Nora dengan Aktifkan daftar blokir jaringan dan Cegah kebocoran IP WebRTC aktif serta Aktifkan proksi nonaktif" />
    </div>
  </figure>
</div>

## Hapus Pelacakan dari Tautan

Nora menghapus parameter pelacakan seperti `fbclid`, `igsh`, dan `utm_source` saat Anda membuka, membagikan, atau menyalin tautan. Anda tidak perlu mengaktifkan apa pun.

## Cegah Kebocoran WebRTC

Situs dapat menggunakan WebRTC, teknologi di balik panggilan di browser, untuk menemukan alamat IP asli Anda meskipun Anda memakai proksi atau VPN. **Cegah kebocoran IP WebRTC** mencegah hal ini dan aktif secara default.

Sebagian besar panggilan tetap berfungsi. Jika ada yang tidak tersambung, nonaktifkan pengaturan ini di **Pengaturan → Preferensi** dan muat ulang halamannya.

## Gunakan Proksi

Di Android dan iOS, aktifkan **Aktifkan proksi** di **Pengaturan → Preferensi** dan masukkan detail proksi HTTP atau SOCKS. Proksi berlaku untuk situs yang Anda buka dan untuk Linimasa. Aplikasi desktop tidak memiliki pengaturan ini.

- Nama pengguna dan kata sandi tetap di perangkat Anda. Keduanya tidak disertakan dalam cadangan atau sinkronisasi.
- Di Android, aplikasi lain di perangkat Anda dapat menggunakan koneksi proksi selama nama pengguna dan kata sandi diatur.
- iOS 16 hanya mendukung proksi HTTP, dan hanya untuk Linimasa. Selain itu, diperlukan iOS 17 atau yang lebih baru.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Proksi</h2>
    <p class="screenshot-card__body">
      Masukkan host dan port. Nama pengguna dan kata sandi bersifat opsional.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/privacy/proxy.webp" width="1080" height="2220" alt="Pengaturan proksi Nora dengan jenis HTTP dan SOCKS serta kolom untuk host, port, nama pengguna, dan kata sandi" />
    </div>
  </figure>
</div>

## Hapus Data Situs

Untuk keluar dari satu situs dan menghapus datanya, buka situs itu dan pilih **⋮ → Alat → Data Situs → Hapus data situs**. Ini hanya memengaruhi profil saat ini. Untuk menghapus data seluruh profil, lihat [Profil dan Akun](/id/nora/profiles/).
