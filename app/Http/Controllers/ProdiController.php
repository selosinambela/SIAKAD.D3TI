<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\User;

class ProdiController extends Controller
{
    public function manajemenDosen()
    {
        // Fetch Users with role 'dosen' and include their Dosen profile
        $dosen = User::where('role', 'dosen')->with('dosen')->get();
        return Inertia::render('Prodi/ManajemenDosen', [
            'dosen' => $dosen
        ]);
    }

    public function laporanAkademik()
    {
        $totalMahasiswa = User::where('role', 'mahasiswa')->count();
        $totalDosen = User::where('role', 'dosen')->count();
        $totalMataKuliah = \App\Models\MataKuliah::count();

        // Example Distribution (Semester 1, 3, 5)
        $mahasiswaPerSemester = [
            'Semester 1' => \App\Models\Mahasiswa::count(), // Simplified for MVP
            'Semester 3' => 0,
            'Semester 5' => 0,
        ];

        return Inertia::render('Prodi/LaporanAkademik', [
            'stats' => [
                'total_mahasiswa' => $totalMahasiswa,
                'total_dosen' => $totalDosen,
                'total_mk' => $totalMataKuliah,
                'distribution' => $mahasiswaPerSemester
            ]
        ]);
    }
    public function monitoringKrs()
    {
        // Fetch all KRS with relations
        $allKrs = \App\Models\Krs::with(['mahasiswa', 'mataKuliah'])
                    ->orderBy('id', 'desc') // Fix: Krs has timestamps=false
                    ->get();

        $monitoringData = $allKrs->map(function ($krs) {
            return [
                'id' => $krs->id,
                'nim' => $krs->mahasiswa_nim,
                'nama' => $krs->mahasiswa->nama,
                'status' => ucfirst($krs->status), // Draft, Diajukan, Disetujui
                'sks' => $krs->mataKuliah->sum('sks'), // Calculate Total SKS
                'semester' => $krs->semester
            ];
        });

        return Inertia::render('Prodi/MonitoringKRS', [
            'monitoring' => $monitoringData
        ]);
    }
}
