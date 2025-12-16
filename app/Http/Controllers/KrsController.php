<?php

namespace App\Http\Controllers;

use App\Models\Krs;
use App\Models\KrsDetail;
use App\Models\MataKuliah;
use App\Models\Mahasiswa;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class KrsController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        if ($user->role !== 'mahasiswa') {
            return redirect()->route('dashboard');
        }

        $mahasiswa = $user->mahasiswa;
        
        // Logic Dynamic Semester based on NIM (Assumed Format: 220xxxxx -> 2022)
        $angkatan = '20' . substr($mahasiswa->nim, 0, 2);
        $currentYear = date('Y');
        $currentMonth = date('n');

        // Logic sederhana: Ganjil (Sept-Jan), Genap (Feb-Agust)
        // Tahun ke-1: Sem 1 (Ganjil), Sem 2 (Genap)
        $yearDiff = $currentYear - intval($angkatan);
        $semester = ($yearDiff * 2) + ($currentMonth >= 8 ? 1 : 0);
        if ($currentMonth < 2) $semester -= 1; // Correction for Jan (still Gasal)
        if ($semester < 1) $semester = 1; // Minimum Sem 1

        // Override if semester is too high or logic outlier, capped at 6 (D3) + extension
        // For Demo/Testing: If user specifically asks, we can make this editable, 
        // but for now automation is safer than schema changes.

        // Get current KRS if exists
        $krs = Krs::with('mataKuliah')
            ->where('mahasiswa_nim', $mahasiswa->nim)
            ->where('semester', $semester)
            ->first();

        // Get Available Mata Kuliah for this semester
        $mataKuliah = MataKuliah::where('semester', $semester)
            ->where('prodi_id', $mahasiswa->prodi_id)
            ->get();

        return Inertia::render('KRS/Index', [
            'krs' => $krs,
            'availableMataKuliah' => $mataKuliah,
            'mahasiswa' => $mahasiswa,
            'currentSemester' => $semester // Pass to frontend for info
        ]);
    }

    public function store(Request $request)
    {
        $user = Auth::user();
        $mahasiswa = $user->mahasiswa;
        
        $request->validate([
            'mata_kuliah_ids' => 'required|array',
            'mata_kuliah_ids.*' => 'exists:mata_kuliah,id',
        ]);

        // Calculate Semester again to be safe
        $angkatan = '20' . substr($mahasiswa->nim, 0, 2);
        $currentYear = date('Y');
        $currentMonth = date('n');
        $yearDiff = $currentYear - intval($angkatan);
        $semester = ($yearDiff * 2) + ($currentMonth >= 8 ? 1 : 0);
        if ($currentMonth < 2) $semester -= 1;
        if ($semester < 1) $semester = 1;

        // Create or Update KRS
        $krs = Krs::firstOrCreate(
            [
                'mahasiswa_nim' => $mahasiswa->nim,
                'semester' => $semester,
                'tahun_akademik' => $currentYear . '/' . ($currentYear + 1)
            ],
            ['status' => 'draft']
        );

        // Sync details
        // Note: Using a custom loop or sync if M-to-M, but here we used KrsDetail manually in ERD plan or M-to-M in Model. 
        // Let's use the relationship defined in Krs Model: belongsToMany
        $krs->mataKuliah()->sync($request->mata_kuliah_ids);

        return redirect()->back()->with('success', 'KRS berhasil disimpan.');
    }

    public function ajukan(Request $request) 
    {
        $user = Auth::user();
        $mahasiswa = $user->mahasiswa;

        // Calculate Semester dynamically
        $angkatan = '20' . substr($mahasiswa->nim, 0, 2);
        $currentYear = date('Y');
        $currentMonth = date('n');
        $yearDiff = $currentYear - intval($angkatan);
        $semester = ($yearDiff * 2) + ($currentMonth >= 8 ? 1 : 0);
        if ($currentMonth < 2) $semester -= 1;
        if ($semester < 1) $semester = 1;
        
        $krs = Krs::where('mahasiswa_nim', $mahasiswa->nim)
             ->where('semester', $semester)
             ->firstOrFail();
             
        $krs->update(['status' => 'diajukan']);
        
        return redirect()->back()->with('success', 'KRS berhasil diajukan ke Dosen Wali.');
    }

    // ==========================================
    // DOSEN AREA
    // ==========================================
    public function indexApproval()
    {
        $user = Auth::user();
        if ($user->role !== 'dosen') {
            return redirect()->route('dashboard');
        }

        $dosen = $user->dosen;
        if (!$dosen) return redirect()->route('dashboard');

        // Filter: Hanya tampilkan KRS milik mahasiswa yanng Dosen Walinya adalah user ini
        $pendingKrs = Krs::with(['mahasiswa', 'mataKuliah'])
            ->where('status', 'diajukan')
            ->whereHas('mahasiswa', function ($q) use ($dosen) {
                $q->where('dosen_wali_nidn', $dosen->nidn);
            })
            ->get();

        return Inertia::render('KRS/Approval', [
            'pendingKrs' => $pendingKrs
        ]);
    }

    public function approve(Request $request, $id)
    {
        $user = Auth::user();
        if ($user->role !== 'dosen') abort(403);

        $krs = Krs::findOrFail($id);
        
        // Simple toggle validation
        $action = $request->input('action', 'approve'); // approve or reject
        $status = $action === 'reject' ? 'ditolak' : 'disetujui';

        $krs->update(['status' => $status]);

        return redirect()->back()->with('message', "KRS Mahasiswa {$krs->mahasiswa->nama} berhasil {$status}.");
    }
}
