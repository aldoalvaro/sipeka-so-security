<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class UserSeeder extends Seeder
{
    /**
     * Seeder akun awal agar tim (Andi & Haikal) bisa langsung login
     * untuk testing API dan UI tanpa harus daftar manual dulu.
     */
    public function run(): void
    {
        // Akun Manager pertama
        User::create([
            'name'     => 'Manager Oscardo',
            'username' => 'manager1',
            'email'    => 'manager@oscardo.com',
            'password' => Hash::make('password123'),
            'role'     => 'manager',
            'status'   => 'bekerja',
        ]);

        // Akun Karyawan contoh, supaya testing fitur karyawan juga bisa langsung jalan
        User::create([
            'name'     => 'Karyawan Satu',
            'username' => 'karyawan1',
            'email'    => 'karyawan1@oscardo.com',
            'password' => Hash::make('password123'),
            'role'     => 'karyawan',
            'status'   => 'senggang',
        ]);

        User::create([
            'name'     => 'Karyawan Dua',
            'username' => 'karyawan2',
            'email'    => 'karyawan2@oscardo.com',
            'password' => Hash::make('password123'),
            'role'     => 'karyawan',
            'status'   => 'senggang',
        ]);
    }
}
