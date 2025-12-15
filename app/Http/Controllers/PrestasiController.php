<?php

namespace App\Http\Controllers;

use App\Models\Prestasi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class PrestasiController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        
        if ($user->role === 'mahasiswa') {
            $prestasi = Prestasi::where('mahasiswa_nim', $user->mahasiswa->nim)
                ->orderBy('id', 'desc')
                ->get()
                ->map(function ($item) {
                    // Map back to frontend expectation
                    return [
                        'id' => $item->id,
                        'nama_kegiatan' => $item->deskripsi, // We store name here
                        'jenis_prestasi' => $item->jenis_prestasi,
                        'tingkat' => $item->tingkat,
                        'tahun' => $item->tanggal ? $item->tanggal->format('Y') : '-',
                        'keterangan' => '-' // info was merged
                    ];
                });

            return Inertia::render('Prestasi/Index', [
                'prestasi' => $prestasi
            ]);
        }

        return redirect()->back();
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama_kegiatan' => 'required|string|max:255',
            'jenis_prestasi' => 'required|string',
            'tingkat' => 'required|string',
            'tahun' => 'required|numeric',
            'keterangan' => 'nullable|string'
        ]);

        Prestasi::create([
            'mahasiswa_nim' => Auth::user()->mahasiswa->nim,
            'deskripsi' => $request->nama_kegiatan . ($request->keterangan ? ' - ' . $request->keterangan : ''),
            'jenis_prestasi' => $request->jenis_prestasi,
            'tingkat' => $request->tingkat,
            'tanggal' => $request->tahun . '-01-01' // Store as Jan 1st of that year
        ]);

        return redirect()->back()->with('success', 'Prestasi berhasil ditambahkan.');
    }
}
