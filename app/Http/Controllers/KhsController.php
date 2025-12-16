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
    public function index(Request $request)
    {
        $user = Auth::user();
        
        try {
            // if ($user->role === 'mahasiswa') {
                // FORCE: Bypass role check for debugging
                $nim = $user->mahasiswa->nim ?? '11223344'; // Fallback for debugging
                
                // 1. Get List of Check semesters (Available KHS)
                $availableSemesters = \App\Models\Krs::where('mahasiswa_nim', $nim)
                    ->where('status', 'disetujui')
                    ->select('semester')
                    ->distinct()
                    ->orderBy('semester', 'desc')
                    ->pluck('semester');
                
                // Determine active semester to view (Default to latest approved or 1)
                $selectedSemester = $request->input('semester', $availableSemesters->first() ?? 1);

                // 2. Transkrip for SELECTED Semester (IPS)
                $krsDetails = \App\Models\KrsDetail::whereHas('krs', function($q) use ($nim, $selectedSemester) {
                    $q->where('mahasiswa_nim', $nim)
                      ->where('status', 'disetujui')
                      ->where('semester', $selectedSemester);
                })->with('mataKuliah')->get();

                $transkrip = [];
                $totalSksSemester = 0;
                $totalBobotSemester = 0;

                foreach ($krsDetails as $detail) {
                    $mk = $detail->mataKuliah;
                    $nilaiRecords = Nilai::where('mahasiswa_nim', $nim)
                        ->where('mata_kuliah_id', $mk->id)
                        ->pluck('nilai', 'jenis_nilai')
                        ->toArray();
                    
                    $tugas = $nilaiRecords['Tugas'] ?? 0;
                    $uts = $nilaiRecords['UTS'] ?? 0;
                    $uas = $nilaiRecords['UAS'] ?? 0;
                    $akhir = ($tugas * 0.3) + ($uts * 0.3) + ($uas * 0.4);
                    
                    if ($akhir >= 85) $grade = 'A';
                    elseif ($akhir >= 80) $grade = 'B+';
                    elseif ($akhir >= 75) $grade = 'B';
                    elseif ($akhir >= 70) $grade = 'C+';
                    elseif ($akhir >= 60) $grade = 'C';
                    elseif ($akhir >= 50) $grade = 'D';
                    else $grade = 'E';

                    $bobotMap = ['A'=>4, 'B+'=>3.5, 'B'=>3, 'C+'=>2.5, 'C'=>2, 'D'=>1, 'E'=>0];
                    $bobot = $bobotMap[$grade] ?? 0;
                    
                    $totalSksSemester += $mk->sks;
                    $totalBobotSemester += ($bobot * $mk->sks);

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
                
                $ips = $totalSksSemester > 0 ? number_format($totalBobotSemester / $totalSksSemester, 2) : 0;

                // 3. Calculate IPK (Cumulative up to NOW)
                // BETTER IPK CALC: Based on Approved KRS History
                $allKrsDetails = \App\Models\KrsDetail::whereHas('krs', function($q) use ($nim) {
                    $q->where('mahasiswa_nim', $nim)->where('status', 'disetujui');
                })->with('mataKuliah')->get();
                
                $totalSksKumulatif = 0;
                $totalBobotKumulatif = 0;

                foreach($allKrsDetails as $d) {
                     // Calculate final grade for each
                     $mk = $d->mataKuliah;
                     $nRecords = Nilai::where('mahasiswa_nim', $nim)->where('mata_kuliah_id', $mk->id)->pluck('nilai', 'jenis_nilai')->toArray();
                     $akhir = (($nRecords['Tugas']??0)*0.3) + (($nRecords['UTS']??0)*0.3) + (($nRecords['UAS']??0)*0.4);
                     
                    if ($akhir >= 85) $g = 'A';
                    elseif ($akhir >= 80) $g = 'B+';
                    elseif ($akhir >= 75) $g = 'B';
                    elseif ($akhir >= 70) $g = 'C+';
                    elseif ($akhir >= 60) $g = 'C';
                    elseif ($akhir >= 50) $g = 'D';
                    else $g = 'E';
                    
                    $bMap = ['A'=>4, 'B+'=>3.5, 'B'=>3, 'C+'=>2.5, 'C'=>2, 'D'=>1, 'E'=>0];
                    $b = $bMap[$g] ?? 0;
                    
                    $totalSksKumulatif += $mk->sks;
                    $totalBobotKumulatif += ($b * $mk->sks);
                }
                
                $ipk = $totalSksKumulatif > 0 ? number_format($totalBobotKumulatif / $totalSksKumulatif, 2) : 0;
                
                $debugData = [
                    'all_krs_raw' => \App\Models\Krs::where('mahasiswa_nim', $nim)->get(),
                    'available_semesters_query' => $availableSemesters,
                    'selected_semester' => $selectedSemester,
                    'krs_details_count' => $krsDetails->count(),
                    'nilai_count' => Nilai::where('mahasiswa_nim', $nim)->count()
                ];

                return Inertia::render('KHS/Index', [
                    'transkrip' => $transkrip,
                    'ips' => $ips,
                    'ipk' => $ipk,
                    'totalSks' => $totalSksSemester,
                    'semester' => $selectedSemester,
                    'availableSemesters' => $availableSemesters,
                    'mahasiswa' => $user->mahasiswa,
                    'debug' => $debugData
                ]);
            // }
            // return redirect()->back();

        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Terjadi Kesalahan di KHS Controller',
                'message' => $e->getMessage(),
                'line' => $e->getLine(),
                'file' => $e->getFile()
            ], 500);
        }
    }
}
