<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SubmissionTugas extends Model
{
    use HasFactory;

    protected $table = 'submission_tugas';

    protected $fillable = ['tugas_id', 'mahasiswa_nim', 'file_path', 'submitted_at', 'nilai'];
    public $timestamps = false;

    protected $casts = [
        'submitted_at' => 'datetime',
    ];

    public function tugas()
    {
        return $this->belongsTo(Tugas::class);
    }

    public function mahasiswa()
    {
        return $this->belongsTo(Mahasiswa::class, 'mahasiswa_nim', 'nim');
    }
}
