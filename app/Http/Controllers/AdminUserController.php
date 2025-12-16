<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Mahasiswa;
use App\Models\Dosen;
use App\Models\OrangTua;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Illuminate\Validation\Rules;

class AdminUserController extends Controller
{
    public function index()
    {
        $users = User::with(['mahasiswa', 'dosen', 'orangTua'])
            ->latest()
            ->get()
            ->map(function ($user) {
                $name = $user->username; // Fallback
                if ($user->role === 'mahasiswa' && $user->mahasiswa) {
                    $name = $user->mahasiswa->nama;
                } elseif ($user->role === 'dosen' && $user->dosen) {
                    $name = $user->dosen->nama;
                } elseif ($user->role === 'orang_tua' && $user->orangTua) {
                    $name = $user->orangTua->nama;
                } elseif ($user->role === 'prodi') {
                    $name = 'Admin Prodi';
                }

                return [
                    'id' => $user->id,
                    'name' => $name,
                    'username' => $user->username,
                    'email' => $user->email,
                    'role' => $user->role,
                ];
            });

        return Inertia::render('Admin/User/Index', [
            'users' => $users
        ]);
    }

    public function create()
    {
        // Fetch all Orang Tua for the dropdown
        $orangTuas = OrangTua::select('id', 'nama', 'user_id')->get();
        // Fetch All Dosen for PA
        $dosens = Dosen::select('nidn', 'nama')->get();
        
        return Inertia::render('Admin/User/Create', [
            'orangTuas' => $orangTuas,
            'dosens' => $dosens
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255', // Profile name
            'email' => 'nullable|string|email|max:255|unique:'.User::class,
            'username' => 'required|string|max:255|unique:'.User::class,
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'role' => 'required|in:mahasiswa,dosen,orang_tua,prodi',
            
            'nim' => 'required_if:role,mahasiswa|unique:mahasiswa,nim',
            'nidn' => 'required_if:role,dosen|unique:dosen,nidn',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
            'orang_tua_id' => 'nullable|exists:orang_tua,id', // Validate parent selection
            'dosen_wali_nidn' => 'nullable|exists:dosen,nidn', // Validate PA
        ]);

        DB::transaction(function () use ($request) {
            // 1. Create Base User (WITHOUT NAME)
            $user = User::create([
                'username' => $request->username,
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'role' => $request->role,
            ]);

            // 2. Create Profile based on Role
            if ($request->role === 'mahasiswa') {
                Mahasiswa::create([
                    'user_id' => $user->id,
                    'nim' => $request->nim,
                    'nama' => $request->name,
                    'telepon' => $request->phone,
                    'alamat' => $request->address ?? '-', 
                    'prodi_id' => 1,
                    'orang_tua_id' => $request->orang_tua_id, // Link Parent
                    'dosen_wali_nidn' => $request->dosen_wali_nidn // Link PA
                ]);
            } elseif ($request->role === 'dosen') {
                Dosen::create([
                    'user_id' => $user->id,
                    'nidn' => $request->nidn,
                    'nama' => $request->name,
                    'prodi_id' => 1 
                ]);
            } elseif ($request->role === 'orang_tua') {
                OrangTua::create([
                    'user_id' => $user->id,
                    'nama' => $request->name,
                    'telepon' => $request->phone,
                    'alamat' => $request->address ?? '-',
                ]);
            }
        });

        return redirect()->route('admin.users.index')->with('success', 'User berhasil ditambahkan.');
    }

    public function destroy(User $user)
    {
        if ($user->id === auth()->id()) {
            return back()->with('error', 'Tidak bisa menghapus akun sendiri.');
        }
        
        $user->delete();
        return back()->with('success', 'User berhasil dihapus.');
    }
}
