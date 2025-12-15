<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Prodi;
use App\Models\Dosen;
use App\Models\OrangTua;
use App\Models\Mahasiswa;
use App\Models\MataKuliah;
use App\Models\Tugas;
use App\Models\Nilai;
use App\Models\Khs;
use App\Models\Krs;
use App\Models\KrsDetail;
use App\Models\Prestasi;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Create Prodi
        $prodi = Prodi::create([
            'kode_prodi' => 'TI-D3',
            'nama_prodi' => 'D3 Teknik Informatika',
            'kaprodi' => 'Dr. Kaprodi, M.Kom'
        ]);

        // 2. Create Users & Roles
        // User Prodi / Admin
        $userProdi = User::create([
            'name' => 'Admin Prodi',
            'email' => 'prodi@siakad.test',
            'password' => Hash::make('password'),
            'role' => 'prodi',
            'username' => 'admin_prodi'
        ]);

        // User Dosen
        $userDosen = User::create([
            'name' => 'Dr. Dosen Pengajar',
            'email' => 'dosen@siakad.test',
            'password' => Hash::make('password'),
            'role' => 'dosen',
            'username' => 'dosen123'
        ]);
        
        $dosen = Dosen::create([
            'nidn' => '1234567890',
            'user_id' => $userDosen->id,
            'nama' => $userDosen->name,
            'bidang_keahlian' => 'Web Development',
            'prodi_id' => $prodi->id
        ]);

        // User Orang Tua
        $userOrtu = User::create([
            'name' => 'Bapak Mahasiswa',
            'email' => 'ortu@siakad.test',
            'password' => Hash::make('password'),
            'role' => 'orang_tua',
            'username' => 'ortu123'
        ]);
        
        $ortu = OrangTua::create([
            'user_id' => $userOrtu->id,
            'nama' => $userOrtu->name,
            'telepon' => '08123456789',
            'alamat' => 'Jl. Orang Tua Bijak No. 1'
        ]);

        // User Mahasiswa
        $userMhs = User::create([
            'name' => 'Mahasiswa Teladan',
            'email' => 'mhs@siakad.test',
            'password' => Hash::make('password'),
            'role' => 'mahasiswa',
            'username' => 'mhs123'
        ]);

        $mahasiswa = Mahasiswa::create([
            'nim' => '23000001',
            'user_id' => $userMhs->id,
            'nama' => $userMhs->name,
            'alamat' => 'Jl. Mahasiswa Rajin No. 12',
            'telepon' => '08987654321',
            'orang_tua_id' => $ortu->id,
            'prodi_id' => $prodi->id
        ]);

        // 3. Create Mata Kuliah
        $mk1 = MataKuliah::create([
            'kode_mk' => 'TI101',
            'nama_mk' => 'Pemrograman Web',
            'sks' => 3,
            'semester' => 3,
            'prodi_id' => $prodi->id
        ]);

        $mk2 = MataKuliah::create([
            'kode_mk' => 'TI102',
            'nama_mk' => 'Basis Data',
            'sks' => 4,
            'semester' => 3,
            'prodi_id' => $prodi->id
        ]);

        $mk3 = MataKuliah::create([
            'kode_mk' => 'TI103',
            'nama_mk' => 'Algoritma & Pemrograman',
            'sks' => 3,
            'semester' => 1,
            'prodi_id' => $prodi->id
        ]);

        // 4. Create KRS (Current Semester)
        $krs = Krs::create([
            'mahasiswa_nim' => $mahasiswa->nim,
            'semester' => 3,
            'tahun_akademik' => '2025/2026',
            'status' => 'disetujui'
        ]);

        KrsDetail::create(['krs_id' => $krs->id, 'mata_kuliah_id' => $mk1->id]);
        KrsDetail::create(['krs_id' => $krs->id, 'mata_kuliah_id' => $mk2->id]);

        // 5. Create Tugas
        Tugas::create([
            'judul' => 'Membuat Landing Page',
            'deskripsi' => 'Buatlah landing page profil diri menggunakan HTML & CSS.',
            'deadline' => now()->addDays(7),
            'mata_kuliah_id' => $mk1->id,
            'dosen_nidn' => $dosen->nidn
        ]);

        // 6. Create Nilai (Past Data)
        Nilai::create([
            'mahasiswa_nim' => $mahasiswa->nim,
            'mata_kuliah_id' => $mk3->id,
            'jenis_nilai' => 'uas',
            'nilai' => 85.00, // A
            'deskripsi' => 'Sangat Baik'
        ]);

        // 7. Create KHS (Past Semester)
        Khs::create([
            'mahasiswa_nim' => $mahasiswa->nim,
            'semester' => 1,
            'ipk' => 3.80,
            'ips' => 3.80,
            'total_sks' => 20
        ]);
        
        // 8. Create Prestasi
        Prestasi::create([
            'mahasiswa_nim' => $mahasiswa->nim,
            'jenis_prestasi' => 'Juara 1 Hackathon Nasional',
            'deskripsi' => 'Membuat aplikasi pengelola sampah.',
            'tingkat' => 'Nasional',
            'tanggal' => now()->subMonths(3)
        ]);
    }
}
