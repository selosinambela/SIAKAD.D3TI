<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\DashboardController;
use App\Models\User;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware(['auth', 'verified'])->group(function () {
    // KRS
    Route::get('/krs', [App\Http\Controllers\KrsController::class, 'index'])->name('krs');
    Route::post('/krs', [App\Http\Controllers\KrsController::class, 'store'])->name('krs.store');
    Route::post('/krs/ajukan', [App\Http\Controllers\KrsController::class, 'ajukan'])->name('krs.ajukan');
    Route::get('/krs/approval', [App\Http\Controllers\KrsController::class, 'indexApproval'])->name('krs.approval');
    Route::post('/krs/{id}/approve', [App\Http\Controllers\KrsController::class, 'approve'])->name('krs.approve');

    // Nilai
    Route::get('/nilai', [App\Http\Controllers\NilaiController::class, 'index'])->name('nilai');
    Route::get('/nilai/{mata_kuliah}', [App\Http\Controllers\NilaiController::class, 'show'])->name('nilai.show');
    Route::post('/nilai', [App\Http\Controllers\NilaiController::class, 'store'])->name('nilai.store');
    
    // Absensi
    Route::get('/absensi', [App\Http\Controllers\AbsensiController::class, 'index'])->name('absensi');
    Route::get('/absensi/{mata_kuliah}', [App\Http\Controllers\AbsensiController::class, 'show'])->name('absensi.show');
    Route::post('/absensi', [App\Http\Controllers\AbsensiController::class, 'store'])->name('absensi.store');

    // Tugas
    Route::get('/tugas', [App\Http\Controllers\TugasController::class, 'index'])->name('tugas');
    Route::get('/tugas/create', [App\Http\Controllers\TugasController::class, 'create'])->name('tugas.create');
    Route::post('/tugas', [App\Http\Controllers\TugasController::class, 'store'])->name('tugas.store');
    Route::get('/tugas/{tugas}', [App\Http\Controllers\TugasController::class, 'show'])->name('tugas.show');
    Route::post('/tugas/{tugas}/submit', [App\Http\Controllers\TugasController::class, 'submit'])->name('tugas.submit');

    // KHS & Transkrip
    Route::get('/khs', [App\Http\Controllers\KhsController::class, 'index'])->name('khs');

    // Prestasi
    Route::get('/prestasi', [App\Http\Controllers\PrestasiController::class, 'index'])->name('prestasi');
    Route::post('/prestasi', [App\Http\Controllers\PrestasiController::class, 'store'])->name('prestasi.store');

    // Jadwal
    Route::get('/jadwal', [App\Http\Controllers\JadwalController::class, 'index'])->name('jadwal');
    Route::get('/dosen/jadwal', [App\Http\Controllers\JadwalController::class, 'indexDosen'])->name('jadwal.dosen');
    
    // Fitur Khusus PRODI
    Route::middleware(['role:prodi'])->group(function () {
        Route::get('/kurikulum', function() { return Inertia::render('Prodi/Kurikulum'); })->name('kurikulum');
        Route::get('/krs-monitoring', [App\Http\Controllers\ProdiController::class, 'monitoringKrs'])->name('krs.monitoring');
        Route::get('/manajemen-dosen', [App\Http\Controllers\ProdiController::class, 'manajemenDosen'])->name('prodi.manajemen_dosen');
        Route::get('/laporan-akademik', [App\Http\Controllers\ProdiController::class, 'laporanAkademik'])->name('prodi.laporan_akademik');
        // User Management
        Route::resource('admin/users', App\Http\Controllers\AdminUserController::class)->names('admin.users');
    });

    // Orang Tua Routes
    Route::middleware(['role:orang_tua'])->group(function () {
        Route::get('/monitoring/nilai', [App\Http\Controllers\OrangTuaController::class, 'monitoringNilai'])->name('monitoring.nilai');
        Route::get('/monitoring/kehadiran', [App\Http\Controllers\OrangTuaController::class, 'monitoringKehadiran'])->name('monitoring.kehadiran');
        Route::get('/monitoring/khs', [App\Http\Controllers\OrangTuaController::class, 'monitoringKHS'])->name('monitoring.khs');
    });

    // Shared Features (All Roles)
    Route::get('/pengumuman', [App\Http\Controllers\GeneralController::class, 'pengumuman'])->name('pengumuman');
    Route::get('/bantuan', [App\Http\Controllers\GeneralController::class, 'bantuan'])->name('bantuan');
});

require __DIR__.'/auth.php';
