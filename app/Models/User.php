<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    // Pastikan Laravel membaca tabel yang benar
    protected $table = 'users';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'username', // Sesuai kolom database kamu
        'email',
        'password',
        'role',
        // 'name' SAYA HAPUS karena tabel users tidak punya kolom name
    ];

    // ==========================================
    // RELASI KE TABEL LAIN (PENTING BUAT DASHBOARD)
    // ==========================================

    public function mahasiswa()
    {
        // Menghubungkan id di users dengan user_id di mahasiswa
        return $this->hasOne(Mahasiswa::class, 'user_id', 'id');
    }

    public function dosen()
    {
        return $this->hasOne(Dosen::class, 'user_id', 'id');
    }

    public function orangTua()
    {
        return $this->hasOne(OrangTua::class, 'user_id', 'id');
    }

    // Relasi tambahan jika admin prodi login (jika punya tabel profil sendiri)
    // Kalau admin tidak punya tabel profil khusus, biarkan saja.

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
}