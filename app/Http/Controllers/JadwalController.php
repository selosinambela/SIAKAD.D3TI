<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class JadwalController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        if ($user->role !== 'mahasiswa') return redirect()->back();

        // 1. Calculate Semester
        $angkatan = '20' . substr($user->mahasiswa->nim, 0, 2);
        $currentYear = date('Y');
        $currentMonth = date('n');
        $yearDiff = $currentYear - intval($angkatan);
        $semester = ($yearDiff * 2) + ($currentMonth >= 8 ? 1 : 0);
        if ($currentMonth < 2) $semester -= 1;
        if ($semester < 1) $semester = 1;

        // 2. Fetch Active Subjects
        $krs = \App\Models\Krs::with('mataKuliah.dosen')
            ->where('mahasiswa_nim', $user->mahasiswa->nim)
            ->where('semester', $semester)
            ->first();
            
        // 3. Generate Hybrid Schedule (Real Data + Mock Time/Room)
        $schedule = [];
        $days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
        $rooms = ['Lab Kom 1', 'Lab Kom 2', 'R. Teori 1', 'R. Teori 2', 'R. Teori 3', 'Lab Jaringan'];
        $times = [
            ['08:00', '10:30'],
            ['10:30', '13:00'],
            ['13:00', '15:30'],
            ['15:30', '17:30']
        ];

        if ($krs) {
            foreach ($krs->mataKuliah as $index => $mk) {
                // Deterministic Assignment based on Course ID or Index to be consistent
                $dayIndex = $index % 5; 
                $timeIndex = $index % 4;
                $roomIndex = $index % 6;

                $schedule[] = [
                    'day' => $days[$dayIndex],
                    'time' => $times[$timeIndex][0] . ' - ' . $times[$timeIndex][1],
                    'mk' => $mk->nama_mk,
                    'room' => $rooms[$roomIndex],
                    'dosen' => $mk->dosen->nama ?? 'Dosen Pengampu'
                ];
            }
        }

        return Inertia::render('Jadwal/Index', [
            'rawSchedule' => $schedule // Pass as prop
        ]);
    }

    public function indexDosen()
    {
        // For Lecturers
        return Inertia::render('Jadwal/IndexDosen');
    }
}
