# Panduan Menutup Project SIAKAD dengan Aman

Halo! Berikut adalah langkah-langkah untuk mematikan semua sistem (server & database) dengan aman agar tidak ada error saat dijalankan kembali nanti.

## 1. Mematikan Terminal VS Code
Jika Anda melihat terminal di bawah layar VS Code masih berjalan (misalnya ada tulisan `C:\laragon...`), cara mematikannya:
- Klik di area terminal tersebut.
- Tekan tombol `Ctrl + C` di keyboard.
- Jika ditanya "Terminate batch job (Y/N)?", ketik `Y` lalu tekan Enter.
- Klik icon "Tempat Sampah" (Kill Terminal) di pojok kanan atas panel terminal untuk menutupnya.

## 2. Mematikan Server Database & Web (Laragon)
Karena kita menggunakan Laragon, kita harus mematikan "mesin" utamanya:
1. Buka aplikasi **Laragon** (biasanya di taskbar bawah atau tray icon).
2. Klik tombol **Stop All**.
3. Pastikan notifikasi di bawah tulisannya "Apache is stopped, MySQL is stopped".
4. Tutup aplikasi Laragon.

## 3. (Opsional) Backup Database
Jika Anda ingin menyimpan data database `siakad_d3ti` agar aman (misalnya mau dipindahkan ke laptop lain):
1. Buka **HeidiSQL**.
2. Klik Kanan pada database `siakad_d3ti` (di panel kiri).
3. Pilih **Export database as SQL**.
4. Simpan file `.sql` tersebut di folder aman.
*Catatan: Langkah ini tidak wajib jika Anda hanya mematikan laptop seperti biasa.*

## 4. Menutup VS Code
Setelah terminal mati dan Laragon stop, Anda bisa menutup VS Code (`X` di pojok kanan atas) dengan aman.

---
**Saat Ingin Menjalankan Project Lagi:**
1. Buka **Laragon** -> Klik **Start All**.
2. Buka project di **VS Code**.
3. Buka Terminal (`Ctrl + J`).
4. Jalankan perintah ini jika ada perubahan kode baru:
   ```bash
   npm run build
   ```
5. Buka browser dan akses alamat website Anda.

Semuanya sudah aman! Selamat beristirahat. 😴
