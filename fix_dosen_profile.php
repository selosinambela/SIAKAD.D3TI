<?php

use App\Models\User;
use App\Models\Dosen;
use App\Models\Prodi;

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

// Fix User ID 3 (Expected to be Dosen based on user logs)
$user = User::find(3);

if ($user && $user->role === 'dosen') {
    $prodi = Prodi::first();
    if (!$user->dosen) {
        Dosen::create([
            'nidn' => '9988776655', // Mock NIDN
            'user_id' => $user->id,
            'nama' => $user->name,
            'bidang_keahlian' => 'Umum',
            'prodi_id' => $prodi ? $prodi->id : 1
        ]);
        echo "Created Dosen profile for User ID 3.";
    } else {
        echo "Dosen profile already exists for User ID 3.";
    }
} elseif ($user) {
    echo "User ID 3 found but role is " . $user->role;
} else {
    echo "User ID 3 not found.";
}
