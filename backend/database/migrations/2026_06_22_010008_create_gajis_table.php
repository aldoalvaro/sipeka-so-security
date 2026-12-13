<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Rekap gaji per periode (KF13)
     */
    public function up(): void
    {
        Schema::create('gajis', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->date('periode_awal');
            $table->date('periode_akhir');
            $table->integer('total_poin')->default(0);
            $table->decimal('total_gaji', 10, 2)->default(0);
            $table->timestamps();

            $table->unique(['user_id', 'periode_awal', 'periode_akhir'], 'gaji_unique_periode');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('gajis');
    }
};
