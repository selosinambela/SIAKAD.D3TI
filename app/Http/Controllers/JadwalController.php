<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class JadwalController extends Controller
{
    public function index()
    {
        // For Students
        return Inertia::render('Jadwal/Index');
    }

    public function indexDosen()
    {
        // For Lecturers
        return Inertia::render('Jadwal/IndexDosen');
    }
}
