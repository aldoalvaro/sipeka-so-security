<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Tugas karyawan (KF14, UC012)
     */
    public function up(): void
    {
        Schema::create('tugas_karyawans', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->enum('jenis_tugas', ['piket', 'pelayanan']);
            $table->string('deskripsi');
            $table->enum('status', ['belum', 'dikerjakan', 'selesai'])->default('belum');
            $table->date('tanggal');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tugas_karyawans');
    }
};
