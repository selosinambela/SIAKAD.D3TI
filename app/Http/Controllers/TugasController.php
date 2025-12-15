<?php

namespace App\Http\Controllers;

use App\Models\Tugas;
use App\Models\MataKuliah;
use App\Models\SubmissionTugas;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class TugasController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        
        if ($user->role === 'dosen') {
             // Show tasks created by this dosen
             $tugas = Tugas::with('mataKuliah')
                ->where('dosen_nidn', $user->dosen->nidn)
                ->latest('id')
                ->get();
             return Inertia::render('Tugas/Index', ['tugas' => $tugas, 'isDosen' => true]);

        } elseif ($user->role === 'mahasiswa') {
             // Simple version: Show all tasks for enrolled courses
             // Ideally filter by Krs, but for MVP we show all tasks related to user's prodi or just all for now to ensure visibility
             // Let's filter by courses that have "disetujui" KRS
             
             $enrolledMkIds = \App\Models\KrsDetail::whereHas('krs', function($q) use ($user) {
                 $q->where('mahasiswa_nim', $user->mahasiswa->nim)->where('status', 'disetujui');
             })->pluck('mata_kuliah_id');

             $tugas = Tugas::with(['mataKuliah', 'dosen'])
                ->whereIn('mata_kuliah_id', $enrolledMkIds)
                ->latest('id')
                ->get();
                
             return Inertia::render('Tugas/Index', ['tugas' => $tugas, 'isDosen' => false]);
        }
        
        return redirect()->back();
    }

    public function create()
    {
        $user = Auth::user();
        if ($user->role !== 'dosen') abort(403);
        
        // Filter matkul by Dosen NIDN
        $mataKuliah = MataKuliah::where('dosen_nidn', $user->dosen->nidn)->get();
        return Inertia::render('Tugas/Create', ['mataKuliah' => $mataKuliah]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'judul' => 'required',
            'mata_kuliah_id' => 'required',
            'deadline' => 'required|date'
        ]);

        Tugas::create([
            'judul' => $request->judul,
            'deskripsi' => $request->deskripsi,
            'mata_kuliah_id' => $request->mata_kuliah_id,
            'deadline' => $request->deadline,
            'dosen_nidn' => Auth::user()->dosen->nidn
        ]);

        return redirect()->route('tugas')->with('success', 'Tugas berhasil dibuat');
    }

    public function show($id)
    {
        $tugas = Tugas::with(['mataKuliah', 'submissions.mahasiswa'])->findOrFail($id);
        $user = Auth::user();
        
        $mySubmission = null;
        if ($user->role === 'mahasiswa') {
            $mySubmission = $tugas->submissions->where('mahasiswa_nim', $user->mahasiswa->nim)->first();
        }

        return Inertia::render('Tugas/Show', [
            'tugas' => $tugas,
            'isDosen' => $user->role === 'dosen',
            'mySubmission' => $mySubmission
        ]);
    }

    public function submit(Request $request, $id)
    {
        $request->validate([
            'file' => 'required|file|max:5000' // 5MB
        ]);

        // Simple storage
        $file = $request->file('file');
        $fileName = time() . '_' . $user = Auth::user()->username . '.' . $file->getClientOriginalExtension();
        $file->move(public_path('uploads/tugas'), $fileName);

        SubmissionTugas::create([
            'tugas_id' => $id,
            'mahasiswa_nim' => Auth::user()->mahasiswa->nim,
            'file_path' => 'uploads/tugas/' . $fileName,
            'submitted_at' => now()
        ]);

        return redirect()->back()->with('success', 'Tugas berhasil dikumpulkan');
    }
}
