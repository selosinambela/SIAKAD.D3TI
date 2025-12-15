# Panduan Mengatur Tampilan Web (SIAKAD)

Website ini dibangun menggunakan **Laravel 12** (Backend), **React.js** (Frontend), dan **Tailwind CSS** (Desain).

Berikut adalah peta lokasi file untuk mengubah tampilan:

## 1. Halaman Utama (Pages)
Lokasi: `resources/js/Pages/`
File-file ini adalah "layar" yang dilihat pengguna.
- **Halaman Depan (Welcome)**: 
  `resources/js/Pages/Welcome.jsx`
  *Tempat mengubah:* Judul besar "SIAKAD D3 TI", warna background depan, kata-kata sambutan.
- **Login**: 
  `resources/js/Pages/Auth/Login.jsx`
  *Tempat mengubah:* Kotak login, logo di halaman login, pilihan tab (Mahasiswa/Dosen).
- **Dashboard**: 
  `resources/js/Pages/Dashboard.jsx`
  *Tempat mengubah:* Tampilan awal setelah berhasil login.

## 2. Tata Letak Permanen (Layouts)
Lokasi: `resources/js/Layouts/`
Layout adalah kerangka yang selalu muncul (seperti Sidebar kiri dan Header atas).
- **Sidebar & Header**: 
  `resources/js/Layouts/AuthenticatedLayout.jsx`
  *Tempat mengubah:* 
  - Menu-menu di sidebar (Dashboard, KRS, Nilai, dll).
  - Judul di sidebar atas (SIAKAD D3 TEKNIK INFORMATIKA).
  - Logo kecil di sidebar.
  - Warna sidebar (cari kode `bg-emerald-900`).

## 3. Komponen Kecil (Components)
Lokasi: `resources/js/Components/`
Bagian-bagian kecil yang dipakai berulang kali.
- **Logo Aplikasi**: `resources/js/Components/ApplicationLogo.jsx`
- **Tombol**: `resources/js/Components/PrimaryButton.jsx`, `DangerButton.jsx`
- **Link/Navigasi**: `resources/js/Components/NavLink.jsx`

## 4. Mengubah Warna & Desain (Tailwind CSS)
Desain diatur langsung di dalam file `.jsx` menggunakan "class".
Contoh kode:
```jsx
<div className="bg-green-500 text-white p-4">
```
- `bg-green-500`: Warna background hijau.
- `text-white`: Warna tulisan putih.
- `p-4`: Padding (jarak dalam).

Jika ingin mengubah warna menjadi biru, ganti `green` menjadi `blue`.
Daftar warna lengkap bisa dilihat di: [https://tailwindcss.com/docs/customizing-colors](https://tailwindcss.com/docs/customizing-colors)

## 5. Cara Menyimpan Perubahan
Setiap kali Anda mengubah file di `resources/js`, Anda harus menjalankan perintah ini di terminal agar perubahan muncul di browser:
```bash
npm run build
```
(Tunggu sampai selesai dan sukses, baru refresh browser).
