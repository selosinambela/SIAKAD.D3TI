<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class AbsensiController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        if ($user->role === 'dosen') {
             $dosen = $user->dosen;
             if(!$dosen) return redirect()->back()->withErrors(['message' => 'Profil belum lengkap']);
             
             // Fetch courses taught by THIS Dosen only
             $mataKuliah = \App\Models\MataKuliah::where('dosen_nidn', $dosen->nidn)->get();
             return Inertia::render('Absensi/IndexDosen', ['mataKuliah' => $mataKuliah]);

        } elseif ($user->role === 'mahasiswa') {
             $mahasiswa = $user->mahasiswa;
             if(!$mahasiswa) return redirect()->back()->withErrors(['message' => 'Profil belum lengkap']);

             $absensi = \App\Models\Absensi::with('mataKuliah')
                ->where('mahasiswa_nim', $mahasiswa->nim)
                ->get();
             
             return Inertia::render('Absensi/IndexMahasiswa', ['absensi' => $absensi]);
        }
        
        return redirect()->back();
    }

    public function show($mata_kuliah_id)
    {
        $user = Auth::user();
        
        if ($user->role === 'dosen') {
            $mk = \App\Models\MataKuliah::findOrFail($mata_kuliah_id);
            // Get students enrolled
             $students = \App\Models\Mahasiswa::whereHas('krs', function($q) use ($mata_kuliah_id) {
                 $q->where('status', 'disetujui')
                   ->whereHas('mataKuliah', function($mkQ) use ($mata_kuliah_id) {
                       $mkQ->where('mata_kuliah.id', $mata_kuliah_id);
                   });
             })->get();

            return Inertia::render('Absensi/ShowDosen', [
                'mataKuliah' => $mk,
                'students' => $students
            ]);
        }
        
        return redirect()->back();
    }

    public function store(Request $request)
    {
        $request->validate([
            'mata_kuliah_id' => 'required|exists:mata_kuliah,id',
            'absensi_data' => 'required|array', // [nim => 'Hadir'|'Absen'...]
            'pertemuan_ke' => 'required|integer'
        ]);

        foreach ($request->absensi_data as $nim => $status) {
            \App\Models\Absensi::updateOrCreate(
                [
                    'mahasiswa_nim' => $nim,
                    'mata_kuliah_id' => $request->mata_kuliah_id,
                    'pertemuan_ke' => $request->pertemuan_ke
                ],
                [
                    'status' => $status,
                    'tanggal' => now()
                ]
            );
        }

        return redirect()->back()->with('success', 'Absensi berhasil disimpan.');
    }
}
