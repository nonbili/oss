---
title: Profil dan Akun
description: Gunakan beberapa akun di situs yang sama dengan profil Nora, pisahkan sesi per situs, dan jelajahi tanpa masuk ke akun.
sidebar:
  order: 3.6
---
Setiap profil memiliki cookie dan data situsnya sendiri. Masuk ke satu akun di satu profil dan akun lain di profil kedua, dan keduanya akan tetap masuk. Anda juga dapat membiarkan sebuah profil tanpa akun yang masuk.

## Tambahkan Profil

Buka **Pengaturan → Profil & Sesi** dan ketuk **+**. Beri profil nama dan warna agar tab-tabnya mudah dibedakan.

Menu **⋮** di samping setiap profil memiliki tindakan berikut:

- **Edit:** Ubah nama atau warna.
- **Ekspor cookie profil:** Simpan cookie profil sebagai file. File ini dapat berisi sesi login, jadi jangan bagikan.
- **Hapus data:** Keluar dari semua situs di profil ini dan tutup tab-tabnya.
- **Hapus:** Hapus profil, data, dan tab-tabnya. Profil Default tidak dapat dihapus.

<div class="screenshot-gallery">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Profil & Sesi</h2>
    <p class="screenshot-card__body">
      Profil Anda, dengan pengaturan sesi di bawahnya.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/settings.webp" width="1080" height="2220" alt="Pengaturan Profil & Sesi Nora dengan empat profil, Satu profil per situs, dan Sembunyikan permintaan masuk" />
    </div>
  </figure>

  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Pilih profil</h2>
    <p class="screenshot-card__body">
      Pilih profil di bagian atas tab baru, lalu buka situs.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/new-tab.webp" width="1080" height="2220" alt="Halaman tab baru Nora dengan profil Otomatis, Default, Work, dan Personal di atas daftar situs" />
    </div>
  </figure>
</div>

## Pilih Profil untuk Tab

- **Tab baru:** Pilih profil di bagian atas halaman sebelum membuka situs.
- **Tab yang sudah terbuka:** Pilih **Buka kembali di profil** dari menu **⋮**. Di desktop, opsi ini ada di menu tab.
- **Tautan di halaman:** Tekan lama tautan dan pilih **Buka di profil**.

Tautan yang Anda buka dari sebuah tab tetap berada di profil tab tersebut.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Buka kembali di profil</h2>
    <p class="screenshot-card__body">
      Alihkan halaman saat ini ke akun lain.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/reopen.webp" width="1080" height="2220" alt="Jendela Buka kembali tab di profil di Nora, dengan Default dipilih untuk halaman Bluesky" />
    </div>
  </figure>
</div>

## Pisahkan Setiap Situs Secara Otomatis

Aktifkan **Satu profil per situs** di **Pengaturan → Profil & Sesi** untuk memberi setiap situs sesinya sendiri tanpa perlu membuat profil. Opsi ini nonaktif secara default.

Tab baru kemudian memakai **Otomatis**. Tautan yang dibuka dari sebuah situs tetap berada di sesi situs itu, meskipun mengarah ke situs lain. Anda tetap dapat memilih salah satu profil Anda sendiri untuk tab mana pun.

Ketuk **Kelola profil otomatis** untuk melihat sesi-sesi ini dan menghapus yang tidak lagi Anda perlukan. Menghapus satu sesi akan mengeluarkan Anda dari situs tersebut.

## Jelajahi Tanpa Masuk

Aktifkan **Sembunyikan permintaan masuk** di **Pengaturan → Profil & Sesi**. Nora menambahkan profil anonim yang menyembunyikan ajakan masuk dan buka-di-aplikasi di Facebook, Instagram, Threads, Tumblr, dan X. Profil Anda yang lain tidak berubah.

Di profil ini, Instagram dibuka dalam versi situs desktop, sehingga Anda dapat terus menggulir postingan akun publik dan memutarnya. Jika sebuah situs tidak berfungsi dengan baik dalam mode ini, nonaktifkan **Sembunyikan permintaan masuk di situs ini** di menu **⋮** situs itu.

Untuk menemukan postingan publik, buka **⋮ → Alat → Cari** dan gunakan **Cari postingan publik**. Pencarian dilakukan di satu jejaring setiap kali melalui DuckDuckGo.

Mode ini menyembunyikan ajakan. Mode ini tidak menyembunyikan alamat IP Anda atau membuka akun privat.

## Masuk dengan Cookie

Beberapa situs menolak proses masuk di dalam aplikasi. Jika itu terjadi, salin sesi Anda dari browser desktop:

1. Di komputer, masuk ke situs tersebut. Lalu salin header `Cookie` dari permintaan halaman melalui alat pengembang browser, atau ekspor file `cookies.txt` dengan ekstensi browser.
2. Di Nora, buka situs yang sama di sebuah tab.
3. Buka **⋮ → Alat → Data Situs** dan ketuk **Suntik cookie**.
4. Pilih profil, lalu tempelkan header atau impor filenya.

Siapa pun yang memiliki cookie ini dapat menggunakan akun Anda. Jangan bagikan, dan hapus salinannya setelah selesai.

<div class="screenshot-gallery screenshot-gallery--single">
  <figure class="screenshot-card">
    <h2 class="screenshot-card__title">Data Situs</h2>
    <p class="screenshot-card__body">
      Ekspor, suntikkan, atau hapus cookie untuk situs yang sedang terbuka.
    </p>
    <div class="screenshot-frame">
      <img src="/screenshots/nora/profiles/site-data.webp" width="1080" height="2220" alt="Alat Data Situs Nora dengan tombol Ekspor cookies.txt, Suntik cookie, dan Hapus data situs" />
    </div>
  </figure>
</div>
