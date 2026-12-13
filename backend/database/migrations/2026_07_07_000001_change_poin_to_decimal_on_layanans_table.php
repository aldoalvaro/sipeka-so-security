<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Mengubah kolom `poin` di tabel `layanans` dari integer menjadi decimal(5,2).
     *
     * Alasan: `poin` sekarang direpresentasikan sebagai PERSENTASE (0-100) komisi
     * dari harga layanan, bukan lagi nilai poin flat. Nilai persentase butuh
     * presisi desimal (mis. 7.5%), sehingga integer tidak cukup.
     *
     * Catatan: pakai raw SQL (bukan Blueprint::change()) supaya tidak perlu
     * dependency tambahan doctrine/dbal yang belum ter-install di project ini.
     */
    public function up(): void
    {
        $driver = Schema::getConnection()->getDriverName();

        if ($driver === 'sqlite') {
            // SQLite tidak mendukung MODIFY COLUMN; cast dilakukan di level Eloquent saja.
            return;
        }

        DB::statement('ALTER TABLE layanans MODIFY poin DECIMAL(5,2) NOT NULL DEFAULT 0');
    }

    public function down(): void
    {
        $driver = Schema::getConnection()->getDriverName();

        if ($driver === 'sqlite') {
            return;
        }

        DB::statement('ALTER TABLE layanans MODIFY poin INT NOT NULL DEFAULT 0');
    }
};
