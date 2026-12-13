<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Transaksi Pelayanan (KF05).
     * user_id = karyawan yang mengerjakan pelayanan (sesuai struktur final).
     */
    public function up(): void
    {
        Schema::create('transaksi_pelayanans', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('layanan_id')->constrained('layanans')->onDelete('cascade');
            $table->string('nama_pelanggan')->nullable();
            $table->decimal('total_harga', 10, 2);
            $table->date('tanggal');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transaksi_pelayanans');
    }
};
