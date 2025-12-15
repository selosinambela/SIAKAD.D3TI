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
        Schema::table('prestasi', function (Blueprint $table) {
            if (!Schema::hasColumn('prestasi', 'nama_kegiatan')) {
                $table->string('nama_kegiatan')->after('mahasiswa_nim');
            }
            if (!Schema::hasColumn('prestasi', 'tahun')) {
                 $table->integer('tahun')->after('tingkat');
            }
            if (!Schema::hasColumn('prestasi', 'keterangan')) {
                 $table->text('keterangan')->nullable()->after('tahun');
            }
            
            // Drop old columns if they exist
            if (Schema::hasColumn('prestasi', 'deskripsi')) {
                $table->dropColumn('deskripsi');
            }
            if (Schema::hasColumn('prestasi', 'tanggal')) {
                $table->dropColumn('tanggal');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('prestasi', function (Blueprint $table) {
            $table->dropColumn(['nama_kegiatan', 'tahun', 'keterangan']);
            $table->text('deskripsi')->nullable();
            $table->date('tanggal')->nullable();
        });
    }
};
