# SURABAYA RUMAH PAHLAWAN (SRP)

Repository website resmi: https://surabayarp.my.id/

## Struktur repository

```text
srp-main/
├── index.html                 # Beranda utama
├── tentang-srp.html           # Profil SRP
├── asaran.html                # Arsip saran
├── README.md                 # Dokumentasi pengenalan SRP
├── Struktur.md               # Dokumentasi struktur repository
├── robots.txt                # Aturan crawler dan sitemap
├── sitemap.xml              # Sitemap utama
├── manifest.json             # PWA
├── sw.js                     # Service worker
├── CNAME                     # Domain GitHub Pages
├── .nojekyll                 # Konfigurasi GitHub Pages
├── BingSiteAuth.xml          # Verifikasi Bing
├── favicon-*.png             # Ikon tab browser
├── icon-*.png                # Ikon PWA
├── og-image.jpg              # Gambar pratinjau berbagi
├── aplikasi-bantu/           # Pusat aplikasi dan folder tiap aplikasi
│   ├── index.html
│   ├── raka/                 # Halaman, panduan, dan APK RAKA
│   ├── raiki/                # Halaman, panduan, dan APK RAIKI
│   ├── rt-terpadu/           # Halaman, panduan, dan APK RT Terpadu
│   └── bendahara-rt-terpadu/ # Halaman, panduan, dan APK Bendahara
├── karya/
│   └── novella/              # Karya novella beserta asetnya
├── utility/
│   ├── iconsrp/              # Logo dan ikon identitas SRP
│   └── kangmas-sabdo/        # Widget, knowledge, aturan, avatar, dokumentasi
├── panduan/                 # Pengalihan URL panduan lama (kompatibilitas)
└── ujian/                    # Seluruh sistem Ujian
    ├── index.html
    ├── ujian.html
    ├── sitemap.xml           # Sitemap khusus Ujian
    ├── bank/
    └── kelas-*/
```

## Prinsip penataan

- Setiap aplikasi menyimpan halaman, panduan, APK, dan aset khususnya di folder aplikasi masing-masing.
- Aset lintas halaman ditempatkan di folder `utility` sesuai kelompok fungsinya.
- Karya novella berada di `karya/novella/`.
- Semua halaman, bank soal, dan sitemap khusus Ujian berada di `ujian/`.
- Berkas root dipertahankan untuk kebutuhan domain, beranda, SEO, PWA, dan verifikasi mesin pencari.

## SEO dan publikasi

- Sitemap utama: `https://surabayarp.my.id/sitemap.xml`
- Sitemap Ujian: `https://surabayarp.my.id/ujian/sitemap.xml`
- Kedua sitemap diumumkan melalui `robots.txt`.
- Setelah publikasi, periksa URL baru `/karya/novella/` dan `/ujian/sitemap.xml` melalui Google Search Console.

## Catatan kompatibilitas URL

- URL lama `/novella/` berubah menjadi `/karya/novella/` karena pemindahan folder karya. Perbarui tautan eksternal yang dikelola SRP. Folder `panduan/` di root dipertahankan hanya sebagai pengalihan URL panduan lama.
- Sitemap Ujian lama `/sitemap-ujian.xml` berpindah menjadi `/ujian/sitemap.xml`.
- URL APK lama `/apk/...` berpindah ke folder aplikasi masing-masing. Tautan internal dan knowledge Kangmas Sabdo sudah diperbarui.
- URL panduan aplikasi tetap berada pada alamat yang sudah digunakan.

## Batasan audit

Kode sumber Cloudflare Worker untuk Kangmas Sabdo tidak termasuk dalam arsip repository ini. File konfigurasi dan secret Worker tidak dipindahkan atau diubah.

---

SURABAYA RUMAH PAHLAWAN @adzendin [Dokumentasi Repository / Version 1.1.2]
