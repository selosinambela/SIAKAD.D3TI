<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Krs extends Model
{
    use HasFactory;

    protected $table = 'krs';
    public $timestamps = false;

    protected $fillable = ['mahasiswa_nim', 'semester', 'tahun_akademik', 'status'];

    public function mahasiswa()
    {
        return $this->belongsTo(Mahasiswa::class, 'mahasiswa_nim', 'nim');
    }

    public function mataKuliah()
    {
        return $this->belongsToMany(MataKuliah::class, 'krs_detail', 'krs_id', 'mata_kuliah_id');
    }

    public function krsDetails()
    {
        return $this->hasMany(KrsDetail::class, 'krs_id');
    }
}
