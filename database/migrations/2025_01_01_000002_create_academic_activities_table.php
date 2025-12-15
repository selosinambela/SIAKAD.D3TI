<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Tabel Mata Kuliah
        Schema::create('mata_kuliah', function (Blueprint $table) {
            $table->id();
            $table->string('kode_mk', 10)->unique();
            $table->string('nama_mk');
            $table->integer('sks');
            $table->integer('semester');
            $table->foreignId('prodi_id')->constrained('prodi')->onDelete('cascade');
            $table->timestamps();
        });

        // Tabel Kurikulum
        Schema::create('kurikulum', function (Blueprint $table) {
            $table->id();
            $table->foreignId('prodi_id')->constrained('prodi')->onDelete('cascade');
            $table->foreignId('mata_kuliah_id')->constrained('mata_kuliah')->onDelete('cascade');
            $table->integer('semester');
            $table->timestamps();
        });

        // Tabel KRS
        Schema::create('krs', function (Blueprint $table) {
            $table->id();
            $table->string('mahasiswa_nim', 15);
            $table->integer('semester');
            $table->string('tahun_akademik', 9);
            $table->enum('status', ['draft', 'diajukan', 'disetujui', 'ditolak'])->default('draft');
            $table->foreign('mahasiswa_nim')->references('nim')->on('mahasiswa')->onDelete('cascade');
            $table->timestamps();
        });

        // Tabel KRS Detail
        Schema::create('krs_detail', function (Blueprint $table) {
            $table->id();
            $table->foreignId('krs_id')->constrained('krs')->onDelete('cascade');
            $table->foreignId('mata_kuliah_id')->constrained('mata_kuliah')->onDelete('cascade');
            $table->timestamps();
        });

        // Tabel Absensi
        Schema::create('absensi', function (Blueprint $table) {
            $table->id();
            $table->integer('pertemuan_ke');
            $table->date('tanggal');
            $table->string('mahasiswa_nim', 15);
            $table->foreignId('mata_kuliah_id')->constrained('mata_kuliah')->onDelete('cascade');
            $table->enum('status', ['hadir', 'ijin', 'sakit', 'alpha'])->default('alpha');
            $table->foreign('mahasiswa_nim')->references('nim')->on('mahasiswa')->onDelete('cascade');
            $table->timestamps();
        });

        // Tabel Tugas
        Schema::create('tugas', function (Blueprint $table) {
            $table->id();
            $table->string('judul');
            $table->text('deskripsi')->nullable();
            $table->dateTime('deadline');
            $table->foreignId('mata_kuliah_id')->constrained('mata_kuliah')->onDelete('cascade');
            $table->string('dosen_nidn', 20);
            $table->foreign('dosen_nidn')->references('nidn')->on('dosen')->onDelete('cascade');
            $table->timestamps();
        });

        // Tabel Submission Tugas
        Schema::create('submission_tugas', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tugas_id')->constrained('tugas')->onDelete('cascade');
            $table->string('mahasiswa_nim', 15);
            $table->string('file_path')->nullable();
            $table->timestamp('submitted_at')->nullable();
            $table->string('nilai')->nullable(); // Assuming score can be non-numeric or just string based on request "nilai", keeping generic
            $table->foreign('mahasiswa_nim')->references('nim')->on('mahasiswa')->onDelete('cascade');
            $table->timestamps();
        });

        // Tabel Nilai
        Schema::create('nilai', function (Blueprint $table) {
            $table->id();
            $table->string('mahasiswa_nim', 15);
            $table->foreignId('mata_kuliah_id')->constrained('mata_kuliah')->onDelete('cascade');
            $table->enum('jenis_nilai', ['tugas', 'quiz', 'uts', 'uas', 'proyek']);
            $table->decimal('nilai', 5, 2);
            $table->text('deskripsi')->nullable();
            $table->foreign('mahasiswa_nim')->references('nim')->on('mahasiswa')->onDelete('cascade');
            $table->timestamps();
        });

        // Tabel KHS
        Schema::create('khs', function (Blueprint $table) {
            $table->id();
            $table->string('mahasiswa_nim', 15);
            $table->integer('semester');
            $table->decimal('ipk', 3, 2);
            $table->decimal('ips', 3, 2);
            $table->integer('total_sks');
            $table->foreign('mahasiswa_nim')->references('nim')->on('mahasiswa')->onDelete('cascade');
            $table->timestamps();
        });

        // Tabel Prestasi
        Schema::create('prestasi', function (Blueprint $table) {
            $table->id();
            $table->string('mahasiswa_nim', 15);
            $table->string('jenis_prestasi');
            $table->text('deskripsi')->nullable();
            $table->string('tingkat')->nullable();
            $table->date('tanggal')->nullable();
            $table->foreign('mahasiswa_nim')->references('nim')->on('mahasiswa')->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('prestasi');
        Schema::dropIfExists('khs');
        Schema::dropIfExists('nilai');
        Schema::dropIfExists('submission_tugas');
        Schema::dropIfExists('tugas');
        Schema::dropIfExists('absensi');
        Schema::dropIfExists('krs_detail');
        Schema::dropIfExists('krs');
        Schema::dropIfExists('kurikulum');
        Schema::dropIfExists('mata_kuliah');
    }
};
