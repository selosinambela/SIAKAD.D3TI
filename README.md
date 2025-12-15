# SIAKAD D3 Teknik Informatika (Sistem Informasi Akademik)

Project ini dibangun menggunakan **Laravel** (Backend), **Inertia.js + React** (Frontend), dan berjalan di lingkungan **Laragon** (Windows).

## 📋 Persyarataan Sistem (Prerequisites)

Pastikan laptop teman-teman sudah terinstall:
1.  **Laragon** (Full Version rekomended, sudah include PHP, MySQL, Apache/Nginx).
2.  **Node.js** (Versi LTS terbaru). Download di [nodejs.org](https://nodejs.org/).
3.  **Git**. Download di [git-scm.com](https://git-scm.com/).
4.  **Composer** (Biasanya sudah ada di Laragon, tapi pastikan bisa dipanggil di terminal).

---

## 🚀 Cara Install (Untuk Pertama Kali)

Ikuti langkah ini berurutan agar project jalan tanpa error "White Screen" atau database error.

### 1. Clone Repository
Buka terminal (bisa Terminal Laragon atau CMD/Powershell), arahkan ke folder `www` di Laragon kalian.
```bash
cd c:\laragon\www
git clone <URL_REPOSITORY_GITHUB_KITA_NANTI>
cd SIAKAD_D3TI
```

### 2. Install Dependencies (Wajib!)
Kita perlu mengunduh "bahan-bahan" project yang tidak ikut ter-upload ke GitHub.
```bash
# Install Library PHP (Laravel)
composer install

# Install Library JavaScript (React/Frontend)
npm install
```

### 3. Setup Environment
Copy file settingan contoh `.env.example` menjadi `.env` asli.
```bash
cp .env.example .env
```
Lalu **BUKA FILE .env** tersebut dengan text editor (Notepad/VS Code), dan pastikan bagian DATABASE seperti ini:
```ini
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=siakad_d3ti   <-- Pastikan namanya ini
DB_USERNAME=root
DB_PASSWORD=             <-- Kosongkan jika default Laragon
```

### 4. Generate Key Aplikasi
```bash
php artisan key:generate
```

### 5. Setup Database
1.  Buka **HeidiSQL** (bawaan Laragon) atau phpMyAdmin.
2.  Buat database baru bernama: `siakad_d3ti`.
3.  Balik ke terminal, jalankan perintah ini untuk mengisi tabel dan data awal (User, Dosen, Matkul):
```bash
php artisan migrate:fresh --seed
```
*Tunggu sampai selesai. Jika berhasil, akan ada tulisan "Database seeding completed successfully."*

---

## ▶️ Cara Menjalankan Aplikasi

Setiap kali mau ngoding atau membuka aplikasi, lakukan 2 hal ini:

1.  **Nyalakan Laragon**: Klik tombol **Start All** (Apache & MySQL harus hijau).
2.  **Nyalakan Frontend Builder**: Buka terminal di folder project, lalu ketik:
    ```bash
    npm run dev
    ```
    *Biarkan terminal ini terbuka selama kalian membuka webnya.*

**Akses Web:**
Buka browser dan ketik: `http://siakad-d3ti.test` (atau `http://localhost/SIAKAD_D3TI/public`).

---

## 🔑 Akun Login (Dummy Data)

Setelah melakukan seeding, gunakan akun-akun ini untuk testing:

| Role | Username | Password | Fitur Utama |
|---|---|---|---|
| **Dosen** | `dosen_normalina` | `123456` | Input Nilai, Absensi, Buat Tugas |
| **Mahasiswa** | `mhs_andi` | `123456` | Lihat KHS, KRS, Kumpul Tugas |
| **Orang Tua** | `ortu_budi` | `123456` | Monitoring Nilai & Absensi Anak |
| **Prodi** | `kaprodi` | `123456` | Laporan Akademik, Manajemen Dosen |

---

## 🛠️ Masalah Umum (Troubleshooting)

**1. Layar Putih (Blank Screen)?**
Biasanya karena lupa `npm run dev` atau build error.
Coba jalankan:
```bash
npm run build
```
Lalu refresh browser.

**2. Error "Table users already exists"?**
Artinya database berantakan. Reset ulang dengan:
```bash
php artisan migrate:fresh --seed
```

**3. Error "Vite manifest not found"?**
Kalian lupa menjalankan `npm install` atau `npm run dev`.

**4. Error "Permission denied" saat upload gambar?**
Jalankan perintah ini untuk membuka akses folder public:
```bash
php artisan storage:link
```

---

## 🤝 Alur Kerja Tim (Git)

1.  **Sebelum ngoding**, selalu tarik update terbaru dari teman:
    ```bash
    git pull origin main
    ```
2.  **Setelah ngoding**, simpan perubahan kalian:
    ```bash
    git add .
    git commit -m "Menambahkan fitur X atau memperbaiki Y"
    git push origin main
    ```

Selamat Ngoding! 🚀
