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
        
        // Get current KRS if exists
        $krs = Krs::with('mataKuliah')
            ->where('mahasiswa_nim', $mahasiswa->nim)
            ->where('semester', 3) // Hardcoded for demo/MVP, ideally dynamic
            ->first();

        // Get Available Mata Kuliah for this semester
        $mataKuliah = MataKuliah::where('semester', 3) // Hardcoded for demo
            ->where('prodi_id', $mahasiswa->prodi_id)
            ->get();

        return Inertia::render('KRS/Index', [
            'krs' => $krs,
            'availableMataKuliah' => $mataKuliah,
            'mahasiswa' => $mahasiswa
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

        // Create or Update KRS
        $krs = Krs::firstOrCreate(
            [
                'mahasiswa_nim' => $mahasiswa->nim,
                'semester' => 3, // demo
                'tahun_akademik' => '2025/2026'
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
        
        $krs = Krs::where('mahasiswa_nim', $mahasiswa->nim)
             ->where('semester', 3)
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

        // Ideally filtering by Dosen Wali, but for MVP: all pending KRS
        $pendingKrs = Krs::with(['mahasiswa', 'mataKuliah'])
            ->where('status', 'diajukan')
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
