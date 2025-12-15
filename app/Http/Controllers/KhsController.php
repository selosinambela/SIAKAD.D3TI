<?php

namespace App\Http\Controllers;

use App\Models\Nilai;
use App\Models\MataKuliah;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class KhsController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        
        if ($user->role === 'mahasiswa') {
            $nim = $user->mahasiswa->nim;

            // Get all courses taken by student
            // For now, we fetch from KRS details joined with Nilai
            // Or simpler: Get all Nilai grouped by matkul
            
            // Logic:
            // 1. Get List of Subjects enrolled (via KRS Approved)
            // 2. Map grades for each Subject
            // 3. Calculate IPK

            $krsDetails = \App\Models\KrsDetail::whereHas('krs', function($q) use ($nim) {
                $q->where('mahasiswa_nim', $nim)->where('status', 'disetujui');
            })->with('mataKuliah')->get();

            $transkrip = [];
            $totalSks = 0;
            $totalBobot = 0;

            foreach ($krsDetails as $detail) {
                $mk = $detail->mataKuliah;
                
                // Get Grades
                $nilaiRecords = Nilai::where('mahasiswa_nim', $nim)
                    ->where('mata_kuliah_id', $mk->id)
                    ->pluck('nilai', 'jenis_nilai')
                    ->toArray();
                
                $tugas = $nilaiRecords['Tugas'] ?? 0;
                $uts = $nilaiRecords['UTS'] ?? 0;
                $uas = $nilaiRecords['UAS'] ?? 0;
                
                // Formula: 30% Tugas + 30% UTS + 40% UAS (Customizable)
                $akhir = ($tugas * 0.3) + ($uts * 0.3) + ($uas * 0.4);
                
                // Grade Letter
                if ($akhir >= 85) $grade = 'A';
                elseif ($akhir >= 80) $grade = 'B+';
                elseif ($akhir >= 75) $grade = 'B';
                elseif ($akhir >= 70) $grade = 'C+';
                elseif ($akhir >= 60) $grade = 'C';
                elseif ($akhir >= 50) $grade = 'D';
                else $grade = 'E';
                
                // Bobot
                $bobotMap = ['A'=>4, 'B+'=>3.5, 'B'=>3, 'C+'=>2.5, 'C'=>2, 'D'=>1, 'E'=>0];
                $bobot = $bobotMap[$grade] ?? 0;
                
                $totalSks += $mk->sks;
                $totalBobot += ($bobot * $mk->sks);

                $transkrip[] = [
                    'kode_mk' => $mk->kode_mk,
                    'nama_mk' => $mk->nama_mk,
                    'sks' => $mk->sks,
                    'tugas' => $tugas,
                    'uts' => $uts,
                    'uas' => $uas,
                    'akhir' => number_format($akhir, 2),
                    'grade' => $grade
                ];
            }

            $ipk = $totalSks > 0 ? number_format($totalBobot / $totalSks, 2) : 0;

            return Inertia::render('KHS/Index', [
                'transkrip' => $transkrip,
                'ipk' => $ipk,
                'totalSks' => $totalSks,
                'mahasiswa' => $user->mahasiswa
            ]);
        }

        return redirect()->back();
    }
}
