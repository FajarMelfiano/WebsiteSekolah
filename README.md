# Website SMP Islam Watestanjung

Website profil sekolah dan dashboard untuk mengelola konten sekolah. Aplikasi ini
dibangun dengan Laravel 12, React, Inertia.js, dan Vite.

## Fitur

- Halaman publik berisi informasi dan konten sekolah.
- Dashboard untuk mengelola pengaturan, statistik, berita, agenda, ekstrakurikuler,
  prestasi, guru, dan galeri.
- Login dan pengelolaan profil pengguna.

## Persyaratan

Pastikan perangkat Anda sudah memiliki:

- PHP 8.2 atau lebih baru, termasuk ekstensi `pdo_mysql`.
- Composer.
- Node.js 20.19+ atau 22.12+, beserta npm.
- Git.
- MySQL (database yang dipakai aplikasi ini).

## Menjalankan secara lokal

Contoh perintah berikut menggunakan PowerShell di Windows. Ganti URL clone jika
Anda menggunakan fork repository.

1. Clone repository dan masuk ke folder project:

   ```powershell
   git clone https://github.com/acfikralf/WebsiteSekolah.git
   cd WebsiteSekolah
   ```

2. Pasang dependency PHP dan buat file konfigurasi lokal:

   ```powershell
   composer install
   if (!(Test-Path .env)) { Copy-Item .env.example .env }
   php artisan key:generate
   ```

   `.env.example` sudah menggunakan MySQL (`DB_CONNECTION=mysql`). Buat
   database MySQL kosong terlebih dahulu, lalu isi kredensialnya di `.env`
   (`DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`). Pastikan juga
   `APP_LOCALE=id` agar pesan validasi tampil dalam Bahasa Indonesia.

3. Buat tabel dan isi data awal:

   ```powershell
   php artisan migrate --seed
   ```

4. Pasang dependency frontend dan buat symbolic link untuk file upload:

   ```powershell
   npm install
   npm run build
   php artisan storage:link
   ```

5. Jalankan aplikasi:

   ```powershell
   composer run dev
   ```

   Buka [http://localhost:8000](http://localhost:8000). Perintah tersebut
   menjalankan server Laravel, Vite, queue listener, dan log viewer. Biarkan
   terminal tetap terbuka selama aplikasi digunakan; tekan `Ctrl+C` untuk
   menghentikannya.

Jika file `.env` sudah ada, jangan menimpanya dengan `.env.example`; periksa
pengaturan database di `.env` dan pastikan database yang dipilih sudah tersedia.

## Login dashboard lokal

Seeder membuat akun admin untuk keperluan pengembangan lokal. Segera ganti
password akun tersebut setelah instalasi.

Buka [http://localhost:8000/login](http://localhost:8000/login), lalu login untuk
mengakses dashboard di `/admin`. Jangan gunakan akun demo di produksi: buat akun
admin sendiri dengan password yang kuat dan pastikan akun demo tidak aktif di
server produksi.

## Perintah yang berguna

```powershell
# Menjalankan test
php artisan test

# Menjalankan ulang seeder tanpa menghapus data yang ada
php artisan db:seed

# Menghapus dan membuat ulang seluruh tabel, lalu mengisi data awal
php artisan migrate:fresh --seed
```

`migrate:fresh` menghapus seluruh data di database yang sedang dikonfigurasi.
Gunakan hanya untuk database lokal yang memang boleh di-reset.

## Catatan produksi

Jangan gunakan kredensial demo di produksi. Gunakan konfigurasi database dan
secret yang aman, pastikan `APP_DEBUG=false`, dan jangan publikasikan file `.env`
atau `APP_KEY`. Perintah `composer run dev` ditujukan untuk pengembangan lokal,
bukan untuk menjalankan aplikasi di server produksi.
