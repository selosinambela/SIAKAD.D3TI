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
        // Tabel Prodi
        Schema::create('prodi', function (Blueprint $table) {
            $table->id();
            $table->string('kode_prodi')->unique();
            $table->string('nama_prodi');
            $table->string('kaprodi')->nullable();
            $table->timestamps();
        });

        // Tabel Orang Tua
        Schema::create('orang_tua', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('cascade');
            $table->string('nama');
            $table->string('telepon')->nullable();
            $table->string('email')->nullable();
            $table->text('alamat')->nullable();
            $table->timestamps();
        });

        // Tabel Mahasiswa
        Schema::create('mahasiswa', function (Blueprint $table) {
            $table->string('nim', 15)->primary(); // Using string NIM as primary as per requirements
            $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('cascade');
            $table->string('nama');
            $table->text('alamat')->nullable();
            $table->string('telepon')->nullable();
            $table->foreignId('orang_tua_id')->nullable()->constrained('orang_tua')->onDelete('set null');
            $table->foreignId('prodi_id')->nullable()->constrained('prodi')->onDelete('set null');
            $table->timestamps();
        });

        // Tabel Dosen
        Schema::create('dosen', function (Blueprint $table) {
            $table->string('nidn', 20)->primary(); // Assuming NIDN is string
            $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('cascade');
            $table->string('nama');
            $table->string('bidang_keahlian')->nullable();
            $table->foreignId('prodi_id')->nullable()->constrained('prodi')->onDelete('set null');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('dosen');
        Schema::dropIfExists('mahasiswa');
        Schema::dropIfExists('orang_tua');
        Schema::dropIfExists('prodi');
    }
};
