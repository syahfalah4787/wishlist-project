# OoppsTracker

OoppsTracker adalah sistem pelacakan internal kolaboratif yang dirancang khusus untuk memanajemen *bug* dan permintaan fitur (*feature requests*) dalam sebuah proyek pengembangan perangkat lunak. Dibangun dengan fokus pada kecepatan, efisiensi, dan antarmuka pengguna yang bersih dan profesional.

## ✨ Fitur Utama

- **Antarmuka Profesional & Bersih**: Desain minimalis yang terinspirasi dari standar industri (seperti GitHub/Linear) tanpa elemen visual yang berlebihan.
- **Light & Dark Mode**: Mendukung mode terang dan gelap secara penuh, dilengkapi dengan deteksi preferensi sistem otomatis.
- **Interaksi Instan (AJAX)**: Pembuatan item baru, pembaruan status, dan penghapusan item dilakukan secara *real-time* dengan manipulasi DOM tanpa perlu memuat ulang halaman (*page reload*).
- **Manajemen Kategori**: Pisahkan tiket berdasarkan jenisnya secara terstruktur: *Bug Report*, *Feature Update*, dan *New Feature*.
- **Pelacakan Status**: Pantau progres setiap item dengan status *Pending*, *Active*, atau *Done*.
- **Sistem Tagging**: Tambahkan label khusus (contoh: `backend`, `urgent`, `ui`) untuk mempermudah pencarian dan filterisasi.
- **Lampiran File**: Dukungan untuk melampirkan file (gambar/dokumen) secara langsung ke dalam setiap laporan.

## 🛠️ Teknologi yang Digunakan

- **Backend**: Laravel 11, PHP 8.x
- **Database**: SQLite (Ringan dan tidak memerlukan konfigurasi server database tambahan)
- **Frontend**: 
  - Blade Templating Engine
  - Tailwind CSS (via CDN untuk styling yang responsif dan modern)
  - Alpine.js (Untuk manajemen *state* UI ringan seperti fitur *Dark Mode*)
  - Vanilla JavaScript (Untuk fungsionalitas AJAX / Fetch API)

## 🚀 Panduan Instalasi (Local Development)

Ikuti langkah-langkah di bawah ini untuk menjalankan proyek ini di mesin lokal Anda:

1. **Clone repositori ini** (jika menggunakan Git) atau ekstrak folder ke dalam direktori *server* lokal Anda (misal: Laragon/XAMPP).
   
2. **Install Dependensi PHP**
   Buka terminal di direktori proyek dan jalankan:
   ```bash
   composer install
   ```

3. **Konfigurasi Environment**
   Salin file konfigurasi bawaan dan sesuaikan pengaturan database (secara default sudah menggunakan SQLite):
   ```bash
   cp .env.example .env
   ```

4. **Generate Application Key**
   ```bash
   php artisan key:generate
   ```

5. **Migrasi Database**
   Buat struktur tabel otomatis ke dalam database SQLite:
   ```bash
   php artisan migrate
   ```

6. **Link Folder Storage**
   Wajib dijalankan agar file lampiran (gambar/dokumen) dapat diakses secara publik melalui web:
   ```bash
   php artisan storage:link
   ```

7. **Jalankan Aplikasi**
   Jika tidak menggunakan Laragon (yang memiliki auto-virtual host), jalankan server bawaan Laravel:
   ```bash
   php artisan serve
   ```
   Aplikasi sekarang dapat diakses melalui `http://localhost:8000` atau *host* lokal yang Anda atur.

---

*Dikembangkan dengan Laravel untuk memastikan skalabilitas, keamanan, dan pemeliharaan kode yang terstruktur.*
