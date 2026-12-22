# SURABAYA RUMAH PAHLAWAN (SRP)

Repository website resmi: https://surabayarp.my.id/

## Struktur repository

```text
srp-main/
├── index.html                  # Beranda utama
├── tentang-srp.html            # Profil SRP
├── asaran.html                 # Arsip saran
├── README.md                   # Pengenalan ekosistem SRP
├── Struktur.md                 # Dokumentasi teknis repository
├── CNAME                       # Domain GitHub Pages
├── .nojekyll                   # Konfigurasi GitHub Pages
├── BingSiteAuth.xml            # Verifikasi Bing
├── robots.txt                  # Aturan crawler dan daftar sitemap
├── sitemap.xml                 # Sitemap utama
├── manifest.json               # PWA
├── sw.js                       # Service worker
├── favicon-*.png               # Ikon tab browser
├── icon-*.png                  # Ikon PWA
├── og-image.jpg                # Gambar pratinjau berbagi
├── karya/
│   ├── index.html              # Katalog utama Karya SRP
│   ├── novella/
│   │   └── index.html          # Novella, cerita, dan KIMO
│   └── bergambar/
│       └── index.html          # Pusat Karya Edukasi Bergambar
├── aplikasi-bantu/
│   ├── index.html              # Pusat Aplikasi Bantu
│   ├── raka/                   # Halaman, panduan, dan APK RAKA
│   ├── raiki/                  # Halaman, panduan, dan APK RAIKI
│   ├── rt-terpadu/             # Halaman, panduan, dan APK RT Terpadu
│   └── bendahara-rt-terpadu/   # Halaman, panduan, dan APK Bendahara
├── utility/
│   ├── iconsrp/                # Logo dan ikon SRP
│   └── kangmas-sabdo/          # Widget, knowledge, aturan, avatar, dokumentasi
├── panduan/                    # Pengalihan URL panduan lama
└── ujian/
    ├── index.html              # Pusat Ujian
    ├── ujian.html              # Halaman ujian
    ├── sitemap.xml             # Sitemap khusus Ujian
    ├── README.MD               # Dokumentasi Ujian
    ├── bank/                   # Bank soal JSON
    └── kelas-*/                # Halaman ujian per kelas
```

## Navigasi universal SRP

- Seluruh halaman indeks `index.html` memakai header utama yang konsisten: logo menuju Beranda, lalu navigasi Karya, Ujian Mandiri, Aplikasi Bantu, Tentang SRP, dan Kotak Saran.
- Navigasi desktop tampil horizontal; pada perangkat seluler berubah menjadi menu hamburger.
- Halaman turunan menampilkan breadcrumb agar pengunjung dapat kembali ke Beranda atau halaman induk dalam satu klik.
- Semua tautan navigasi utama menuju halaman/folder tujuan, bukan anchor scroll pada beranda.
- Pengecualian: `ujian/ujian.html` adalah halaman pelaksanaan ujian dan tidak disentuh oleh pembaruan header universal.
- Header universal memakai logo `/utility/iconsrp/logo-header.png` dan slogan “Dari Surabaya, Berkarya untuk Indonesia.”
- Header universal menggunakan tautan absolut dari root domain agar tetap benar pada folder bertingkat.
- Tautan yang sama boleh muncul pada konteks berbeda jika fungsinya berbeda; tautan navigasi yang hanya mengulang header tanpa manfaat tambahan dihindari.

## Prinsip penataan

- Karya SRP memiliki halaman induk di `karya/index.html` dan dipahami sebagai ruang luas bagi hasil cipta, gagasan, pemikiran, serta penerapan; bukan sinonim seni atau sejarah.
- Kategori yang tampil saat ini adalah ruang yang tersedia, bukan batas keseluruhan makna Karya SRP.
- Karya novella dan KIMO tetap berada di `karya/novella/`; URL yang sudah ada dipertahankan.
- Karya edukasi bergambar memiliki ruang tersendiri di `karya/bergambar/`.
- Folder pratinjau dan berkas unduhan dibuat saat aset karya terkait sudah tersedia, bukan sebagai folder kosong.
- Setiap aplikasi menyimpan halaman, panduan, APK, dan aset khususnya di folder aplikasi masing-masing.
- Aset identitas SRP dan aset Kangmas Sabdo berada di bawah `utility/`.
- Seluruh halaman, bank soal, dan sitemap khusus Ujian berada di `ujian/`.
- Root hanya menampung halaman utama dan berkas konfigurasi/SEO/PWA yang dibutuhkan website.

## SEO dan publikasi

- Sitemap utama: `https://surabayarp.my.id/sitemap.xml`
- Sitemap Ujian: `https://surabayarp.my.id/ujian/sitemap.xml`
- Kedua sitemap diumumkan melalui `robots.txt`.
- Pembaruan sitemap untuk halaman Karya SRP menjadi pekerjaan audit SEO berikutnya.

## Kompatibilitas URL

- Folder `panduan/` di root dipertahankan sementara sebagai pengalihan dari URL panduan lama ke lokasi panduan baru. Jangan hapus sebelum tautan lama dan kebutuhan indeks Google dipastikan aman.
- Karya novella menggunakan URL `/karya/novella/` dan tetap dipertahankan.
- Halaman induk Karya SRP menggunakan URL `/karya/`.
- Karya Edukasi Bergambar menggunakan URL `/karya/bergambar/`.
- Sitemap Ujian berada di `/ujian/sitemap.xml`; sitemap duplikat di root tidak digunakan.
- Beranda memanggil logo dari `/utility/iconsrp/` dan widget Kangmas Sabdo dari `/utility/kangmas-sabdo/`.

## Berkas yang dipertahankan di root

`CNAME`, `.nojekyll`, `BingSiteAuth.xml`, `robots.txt`, `sitemap.xml`, `manifest.json`, `sw.js`, ikon PWA, favicon, dan `og-image.jpg` tetap berada di root karena digunakan oleh domain, crawler, browser, PWA, atau pratinjau berbagi.

## Batasan audit

Kode sumber Cloudflare Worker Kangmas Sabdo berada di layanan Cloudflare dan tidak termasuk repository ini. Repository hanya menyimpan integrasi widget, knowledge, aturan, dokumentasi, serta aset pendukung.

---

SURABAYA RUMAH PAHLAWAN @adzendin [Struktur Repository / Version 1.1.7]
