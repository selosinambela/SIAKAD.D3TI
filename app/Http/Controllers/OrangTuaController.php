<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class OrangTuaController extends Controller
{
    public function monitoringNilai()
    {
        $user = auth()->user();
        if ($user->role !== 'orang_tua') abort(403);

        $mahasiswa = $user->orangTua->mahasiswa->first();
        
        if (!$mahasiswa) {
            return Inertia::render('OrangTua/Nilai', [
                'mahasiswa' => null,
                'nilai' => []
            ]);
        }
        
        // Fetch grades for the student
        $nilai = \App\Models\Nilai::with('mataKuliah')
            ->where('mahasiswa_nim', $mahasiswa->nim)
            ->get();

        return Inertia::render('OrangTua/Nilai', [
            'mahasiswa' => $mahasiswa,
            'nilai' => $nilai
        ]);
    }

    public function monitoringKehadiran()
    {
        $user = auth()->user();
        if ($user->role !== 'orang_tua') abort(403);

        $mahasiswa = $user->orangTua->mahasiswa->first();
        
        if (!$mahasiswa) {
             return Inertia::render('OrangTua/Kehadiran', [
                'mahasiswa' => null,
                'absensi' => []
            ]);
        }

        // Fetch attendance
        $absensi = \App\Models\Absensi::with('mataKuliah')
            ->where('mahasiswa_nim', $mahasiswa->nim)
            ->orderBy('tanggal', 'desc')
            ->get();

        return Inertia::render('OrangTua/Kehadiran', [
            'mahasiswa' => $mahasiswa,
            'absensi' => $absensi
        ]);
    }

    public function monitoringKHS()
    {
        $user = auth()->user();
        if ($user->role !== 'orang_tua') abort(403);

        $mahasiswa = $user->orangTua->mahasiswa->first();

        if (!$mahasiswa) {
             return Inertia::render('OrangTua/KHS', [
                'mahasiswa' => null,
                'transkrip' => [],
                'ipk' => 0,
                'totalSks' => 0
            ]);
        }

        // Calculate KHS (Using logic similar to KhsController)
        $krsDetails = \App\Models\KrsDetail::whereHas('krs', function($q) use ($mahasiswa) {
            $q->where('mahasiswa_nim', $mahasiswa->nim)->where('status', 'disetujui');
        })->with('mataKuliah')->get();

        $transkrip = [];
        $totalSks = 0;
        $totalBobot = 0;

        foreach ($krsDetails as $detail) {
            $mk = $detail->mataKuliah;
            $nilaiRecords = \App\Models\Nilai::where('mahasiswa_nim', $mahasiswa->nim)
                ->where('mata_kuliah_id', $mk->id)
                ->pluck('nilai', 'jenis_nilai')->toArray();
            
            $akhir = (($nilaiRecords['Tugas']??0)*0.3) + (($nilaiRecords['UTS']??0)*0.3) + (($nilaiRecords['UAS']??0)*0.4);
            
            if ($akhir >= 85) $grade = 'A';
            elseif ($akhir >= 80) $grade = 'B+';
            elseif ($akhir >= 75) $grade = 'B';
            elseif ($akhir >= 70) $grade = 'C+';
            elseif ($akhir >= 60) $grade = 'C';
            elseif ($akhir >= 50) $grade = 'D';
            else $grade = 'E';

            $bobotMap = ['A'=>4, 'B+'=>3.5, 'B'=>3, 'C+'=>2.5, 'C'=>2, 'D'=>1, 'E'=>0];
            $bobot = $bobotMap[$grade] ?? 0;
            
            $totalSks += $mk->sks;
            $totalBobot += ($bobot * $mk->sks);

            $transkrip[] = [
                'kode_mk' => $mk->kode_mk,
                'nama_mk' => $mk->nama_mk,
                'sks' => $mk->sks,
                'akhir' => number_format($akhir, 2),
                'grade' => $grade
            ];
        }

        $ipk = $totalSks > 0 ? number_format($totalBobot / $totalSks, 2) : 0;

        return Inertia::render('OrangTua/KHS', [
            'mahasiswa' => $mahasiswa,
            'transkrip' => $transkrip,
            'ipk' => $ipk,
            'totalSks' => $totalSks
        ]);
    }
}
