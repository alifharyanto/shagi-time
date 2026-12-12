# Shagi.time — Waktunya Shabu & Grill

Website company profile dan menu Shagi.time. HTML, CSS, dan JavaScript vanilla; tidak membutuhkan build step atau dependency.

## Jalankan lokal

1. Buka folder proyek `shagi-time` di VS Code.
2. Jalankan `index.html` dengan ekstensi Live Server.
3. Navigasi utama membawa ke halaman di folder `pages/`.

Google Fonts dan embed Instagram memerlukan koneksi internet. Tanpa koneksi, font fallback dan kartu Reels tetap tersedia.

## Ganti foto menu

1. Taruh poster/foto JPG di `assets/images/menu/`, misalnya `menu-01.jpg`, `menu-02.jpg`, dan seterusnya.
2. Buka `script/data/menu-data.js`.
3. Ubah nilai `image` untuk menu yang sesuai, menggunakan path dari root proyek, misalnya `assets/images/menu/menu-01.jpg`.
4. Isi/ubah `title`, `category`, dan `caption` di objek yang sama. Kategori filter yang tersedia: `Shabu`, `Grill`, `Nasi & Lauk`, `Dessert/Minuman`, dan `Paket`.

Sebelum foto ditambahkan, situs menampilkan blok placeholder bertuliskan nama menu. Gambar otomatis lazy-load.

## Ganti URL Instagram Reels

1. Buka `script/data/reels-data.js`.
2. Ganti enam URL `REPLACE_WITH_REEL_01` sampai `REPLACE_WITH_REEL_06` dengan URL Reel publik dari akun Instagram.
3. Ubah caption, dan jika ada thumbnail lokal, taruh di `assets/images/gallery/` lalu ubah nilai `thumbnail`.

Embed Instagram resmi baru dimuat setelah URL Reel valid dimasukkan. Jika embed tidak berhasil dimuat, kartu dengan thumbnail dan tautan ke Instagram tetap terlihat.

## Ganti nomor WhatsApp dan data cabang

Edit `script/data/branch-data.js`:

- `whatsapp`: nomor internasional tanpa `+` atau spasi, contoh `6281574086034`.
- `whatsappDisplay`: teks nomor yang tampil di halaman kontak.
- `instagram` dan `website`: tautan sosial bisnis.
- `branches`: nama, alamat, jam buka, URL Google Maps, path foto, dan deskripsi setiap cabang.

Isi detail berlabel “perlu konfirmasi” setelah alamat lengkap, jam operasional, jangkauan/minimal order home service, serta periode promo Cipayung dipastikan.

## Deploy ke GitHub Pages

1. Buat repository GitHub dan unggah seluruh isi folder ini.
2. Buka **Settings → Pages** pada repository.
3. Pilih **Deploy from a branch**, pilih branch publikasi (biasanya `main`) dan folder `/(root)`, lalu simpan.
4. Tunggu URL GitHub Pages aktif. Pastikan `index.html` berada di root repository (bukan di subfolder).
5. Setelah mengubah file data atau gambar, commit dan push ulang.

## Struktur

```text
index.html
pages/                 Halaman menu, lokasi, home service, reels, kontak
assets/images/         Folder logo, menu, gallery, textures, dan gambar OG
style/                 Reset, token, komponen, dan stylesheet halaman
script/                Interaksi vanilla JS dan data owner di script/data/
```
