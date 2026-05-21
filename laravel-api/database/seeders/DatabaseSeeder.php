<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Isi database dengan data contoh
     */
    public function run(): void
    {
        // Hapus data lama agar tidak duplikat
        User::truncate();

        $users = [
            ['name' => 'Budi Santoso',    'email' => 'budi@example.com',    'phone' => '081234567890'],
            ['name' => 'Siti Rahayu',     'email' => 'siti@example.com',    'phone' => '082345678901'],
            ['name' => 'Ahmad Fauzi',     'email' => 'ahmad@example.com',   'phone' => '083456789012'],
            ['name' => 'Dewi Anggraini',  'email' => 'dewi@example.com',    'phone' => '084567890123'],
            ['name' => 'Rizky Pratama',   'email' => 'rizky@example.com',   'phone' => '085678901234'],
        ];

        foreach ($users as $user) {
            User::create($user);
        }

        $this->command->info('✓ 5 data user berhasil ditambahkan.');
    }
}
