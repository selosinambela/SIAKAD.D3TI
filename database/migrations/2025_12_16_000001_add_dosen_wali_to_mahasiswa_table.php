<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('mahasiswa', function (Blueprint $table) {
            $table->string('dosen_wali_nidn')->nullable()->after('prodi_id');
            
            // Add foreign key constraint if you want strict integrity
            // $table->foreign('dosen_wali_nidn')->references('nidn')->on('dosen')->onDelete('set null');
        });
    }

    public function down()
    {
        Schema::table('mahasiswa', function (Blueprint $table) {
            $table->dropColumn('dosen_wali_nidn');
        });
    }
};
