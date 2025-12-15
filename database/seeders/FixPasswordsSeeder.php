<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class FixPasswordsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = User::all();
        
        foreach ($users as $user) {
            // Assuming we want to set all passwords to '123456' but hashed
            // Or if we want to hash the existing plain text password (if we assume it's currently plain text)
            // But to be safe and consistent, let's set them all to '123456' hashed.
            
            $user->password = Hash::make('123456');
            $user->save();
            
            $this->command->info("Updated password for user: {$user->username}");
        }
    }
}
