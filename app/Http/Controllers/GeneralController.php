<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class GeneralController extends Controller
{
    public function pengumuman()
    {
        // Placeholder for fetching announcements
        return Inertia::render('General/Pengumuman');
    }

    public function bantuan()
    {
        return Inertia::render('General/Bantuan');
    }
}
