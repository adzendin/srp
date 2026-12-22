# Dokumentasi Kangmas Sabdo — SRP

## Komponen yang tersedia dalam repository

- `../kangmas-sabdo-widget.js` (folder utility/kangmas-sabdo): antarmuka/widget chat yang dipasang pada website utama.
- `../srp-knowledge.json`: basis pengetahuan yang dipakai integrasi widget.
- `../sabdo_rules.md`: aturan perilaku dan batasan Sabdo.
- `../kangmas_sabdo_diam.png` dan `../kangmas_sabdo_tersenyum.png`: aset avatar.

## Worker eksternal

Widget dalam berkas ZIP merujuk ke layanan Cloudflare Worker `kangmas-sabdo-proxy.adzendin.workers.dev`. Kode sumber Worker, konfigurasi deployment, dan secret tidak ditemukan dalam arsip ini. Karena itu Worker tidak dipindahkan atau diubah dalam pembaruan ini.

## Prinsip pemeliharaan

1. Pertahankan nama dan lokasi aset akar selama widget masih merujuknya.
2. Jangan memasukkan API key, token, atau secret ke repository publik.
3. Perubahan endpoint harus diselaraskan antara widget dan Worker, lalu diuji sebelum deployment.
4. Perubahan knowledge/rules perlu diperiksa agar tidak mengubah perilaku yang sudah berjalan tanpa persetujuan.

## Yang dibutuhkan untuk audit Worker penuh

Ekspor kode sumber Worker dan konfigurasi non-rahasia dari Cloudflare. Secret tetap dikelola melalui environment variables/secret store Cloudflare, bukan dikirim ke repository.
