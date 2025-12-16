<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Mahasiswa extends Model
{
    use HasFactory;

    protected $table = 'mahasiswa';
    protected $primaryKey = 'nim';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = ['nim', 'user_id', 'nama', 'alamat', 'telepon', 'orang_tua_id', 'prodi_id', 'dosen_wali_nidn'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function prodi()
    {
        return $this->belongsTo(Prodi::class);
    }

    public function orangTua()
    {
        return $this->belongsTo(OrangTua::class);
    }

    public function krs()
    {
        return $this->hasMany(Krs::class, 'mahasiswa_nim', 'nim');
    }

    public function nilai()
    {
        return $this->hasMany(Nilai::class, 'mahasiswa_nim', 'nim');
    }

    public function dosenWali()
    {
        return $this->belongsTo(Dosen::class, 'dosen_wali_nidn', 'nidn');
    }

    public function absensi()
    {
        return $this->hasMany(Absensi::class, 'mahasiswa_nim', 'nim');
    }
}
