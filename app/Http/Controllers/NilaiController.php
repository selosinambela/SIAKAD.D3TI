<?php

namespace App\Http\Controllers;

use App\Models\MataKuliah;
use App\Models\Nilai;
use App\Models\KrsDetail;
use App\Models\Mahasiswa;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class NilaiController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        if ($user->role !== 'dosen') return redirect()->back();

        // Show courses taught by Dosen
        $mataKuliah = MataKuliah::where('dosen_nidn', $user->dosen->nidn)->get();
        return Inertia::render('Nilai/Index', ['mataKuliah' => $mataKuliah]);
    }

    public function show($mataKuliahId)
    {
        $user = Auth::user();
        if ($user->role !== 'dosen') return redirect()->back();

        $mataKuliah = MataKuliah::findOrFail($mataKuliahId);
        
        // Find students enrolled in this course via KRS (approved only)
        // Note: For demo simplicity, we get all students who have this course in their KRS
        $enrolledNim = KrsDetail::where('mata_kuliah_id', $mataKuliahId)
            ->whereHas('krs', function($q) {
                $q->where('status', 'disetujui');
            })
            ->pluck('krs.mahasiswa_nim'); // This might need join, simpler:
            
        // Refined Query
        $students = Mahasiswa::whereHas('krs', function($q) use ($mataKuliahId) {
            $q->where('status', 'disetujui')
              ->whereHas('details', function($d) use ($mataKuliahId) {
                  $d->where('mata_kuliah_id', $mataKuliahId);
              });
        })->with(['nilai' => function($q) use ($mataKuliahId) {
            $q->where('mata_kuliah_id', $mataKuliahId);
        }])->get();

        return Inertia::render('Nilai/Show', [
            'mataKuliah' => $mataKuliah,
            'students' => $students
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'mata_kuliah_id' => 'required',
            'nilai_data' => 'required|array' // [nim => { tugas: 80, uts: 90 ... }]
        ]);

        foreach ($request->nilai_data as $nim => $scores) {
            // Save Tugas
            if (isset($scores['tugas'])) {
                Nilai::updateOrCreate(
                    ['mahasiswa_nim' => $nim, 'mata_kuliah_id' => $request->mata_kuliah_id, 'jenis_nilai' => 'Tugas'],
                    ['nilai' => $scores['tugas']]
                );
            }
            // Save UTS
            if (isset($scores['uts'])) {
                Nilai::updateOrCreate(
                    ['mahasiswa_nim' => $nim, 'mata_kuliah_id' => $request->mata_kuliah_id, 'jenis_nilai' => 'UTS'],
                    ['nilai' => $scores['uts']]
                );
            }
            // Save UAS
            if (isset($scores['uas'])) {
                Nilai::updateOrCreate(
                    ['mahasiswa_nim' => $nim, 'mata_kuliah_id' => $request->mata_kuliah_id, 'jenis_nilai' => 'UAS'],
                    ['nilai' => $scores['uas']]
                );
            }
        }

        return redirect()->back()->with('success', 'Nilai berhasil disimpan');
    }
}
