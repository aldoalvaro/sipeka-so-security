<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Pivot bahan yang dibutuhkan per layanan (KF03 - tentukan bahan per layanan)
     */
    public function up(): void
    {
        Schema::create('layanan_bahan', function (Blueprint $table) {
            $table->id();
            $table->foreignId('layanan_id')->constrained('layanans')->onDelete('cascade');
            $table->foreignId('bahan_id')->constrained('bahans')->onDelete('cascade');
            $table->decimal('jumlah_digunakan', 10, 2);
            $table->timestamps();

            $table->unique(['layanan_id', 'bahan_id'], 'layanan_bahan_unique');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('layanan_bahan');
    }
};
