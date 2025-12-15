<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class AssignDosenSeeder extends Seeder
{
    public function run()
    {
        // Get all Dosen
        $dosenList = DB::table('dosen')->pluck('nidn')->toArray();
        $totalDosen = count($dosenList);

        if ($totalDosen === 0) return;

        // Get all Mata Kuliah
        $matkulList = DB::table('mata_kuliah')->get();

        $index = 0;
        foreach ($matkulList as $mk) {
            // Assign round-robin
            $nidn = $dosenList[$index % $totalDosen];
            
            DB::table('mata_kuliah')
                ->where('id', $mk->id)
                ->update(['dosen_nidn' => $nidn]);
            
            $index++;
        }
    }
}
