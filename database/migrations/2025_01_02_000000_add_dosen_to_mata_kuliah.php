<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('mata_kuliah', function (Blueprint $table) {
            $table->string('dosen_nidn', 20)->nullable()->after('prodi_id');
            // Adding index for performance, foreign key constraint optional for now depending on strictness wanted
            $table->index('dosen_nidn');
        });
    }

    public function down()
    {
        Schema::table('mata_kuliah', function (Blueprint $table) {
            $table->dropColumn('dosen_nidn');
        });
    }
};
