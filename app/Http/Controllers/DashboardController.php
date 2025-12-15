<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $role = $user->role;

        switch ($role) {
            case 'mahasiswa':
                return Inertia::render('Dashboard/Mahasiswa', [
                    'mahasiswa' => $user->mahasiswa,
                    // Load academic data here
                ]);
            case 'dosen':
                return Inertia::render('Dashboard/Dosen', [
                    'dosen' => $user->dosen,
                ]);
            case 'prodi':
                return Inertia::render('Dashboard/Prodi', [
                    // Stats
                ]);
            case 'orang_tua':
                return Inertia::render('Dashboard/OrangTua', [
                    'students' => $user->orangTua->mahasiswa, // Assuming rel
                ]);
            default:
                return Inertia::render('Dashboard');
        }
    }
}
