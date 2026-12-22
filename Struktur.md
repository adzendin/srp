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
├── aplikasi-bantu/
│   ├── index.html              # Pusat Aplikasi Bantu
│   ├── raka/                   # Halaman, panduan, dan APK RAKA
│   ├── raiki/                  # Halaman, panduan, dan APK RAIKI
│   ├── rt-terpadu/             # Halaman, panduan, dan APK RT Terpadu
│   └── bendahara-rt-terpadu/   # Halaman, panduan, dan APK Bendahara
├── karya/
│   └── novella/                # Karya novella beserta aset
├── utility/
│   ├── iconsrp/                # Logo dan ikon SRP
│   └── kangmas-sabdo/          # Widget, knowledge, aturan, avatar, dokumentasi
├── panduan/                    # Pengalihan URL panduan lama
└── ujian/
    ├── index.html              # Pusat Ujian
    ├── ujian.html               # Halaman ujian
    ├── sitemap.xml              # Sitemap khusus Ujian
    ├── README.MD                # Dokumentasi Ujian
    ├── bank/                    # Bank soal JSON
    └── kelas-*/                 # Halaman ujian per kelas
```

## Prinsip penataan

- Setiap aplikasi menyimpan halaman, panduan, APK, dan aset khususnya di folder aplikasi masing-masing.
- Aset identitas SRP dan aset Kangmas Sabdo berada di bawah `utility/`.
- Karya novella berada di `karya/novella/`.
- Seluruh halaman, bank soal, dan sitemap khusus Ujian berada di `ujian/`.
- Root hanya menampung halaman utama dan berkas konfigurasi/SEO/PWA yang dibutuhkan website.

## SEO dan publikasi

- Sitemap utama: `https://surabayarp.my.id/sitemap.xml`
- Sitemap Ujian: `https://surabayarp.my.id/ujian/sitemap.xml`
- Kedua sitemap diumumkan melalui `robots.txt`.
- Sitemap utama memuat URL kanonis novella di `/karya/novella/` dan panduan aktif di folder masing-masing aplikasi.

## Kompatibilitas URL

- Folder `panduan/` di root dipertahankan sementara sebagai pengalihan dari URL panduan lama ke lokasi panduan baru. Jangan hapus sebelum tautan lama dan kebutuhan indeks Google dipastikan aman.
- Karya novella menggunakan URL baru `/karya/novella/`.
- Sitemap Ujian berada di `/ujian/sitemap.xml`; sitemap duplikat di root tidak digunakan.
- Beranda memanggil logo dari `/utility/iconsrp/` dan widget Kangmas Sabdo dari `/utility/kangmas-sabdo/`.

## Berkas yang dipertahankan di root

`CNAME`, `.nojekyll`, `BingSiteAuth.xml`, `robots.txt`, `sitemap.xml`, `manifest.json`, `sw.js`, ikon PWA, favicon, dan `og-image.jpg` tetap berada di root karena digunakan oleh domain, crawler, browser, PWA, atau pratinjau berbagi.

## Batasan audit

Kode sumber Cloudflare Worker Kangmas Sabdo berada di layanan Cloudflare dan tidak termasuk repository ini. Repository hanya menyimpan integrasi widget, knowledge, aturan, dokumentasi, serta aset pendukung.

---

SURABAYA RUMAH PAHLAWAN @adzendin [Struktur Repository / Version 1.1.3]
