<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Index tambahan untuk mendukung KnF02 (laporan harus tampil < 5 detik).
     * Target: KF10 (Laporan Pemasukan), KF11 (Laporan Pengeluaran),
     * KF12 (Laporan Stok & Penggunaan Bahan), KF13 (Laporan Gaji/Poin Karyawan).
     */
    public function up(): void
    {
        // KF10 - Laporan Pemasukan: filter transaksi by rentang tanggal,
        // sering juga dikelompokkan per karyawan.
        Schema::table('transaksi_pelayanans', function (Blueprint $table) {
            $table->index('tanggal', 'idx_transaksi_tanggal');
            $table->index(['user_id', 'tanggal'], 'idx_transaksi_user_tanggal');
        });

        // KF11 - Laporan Pengeluaran: filter by rentang tanggal,
        // kadang juga difilter per kategori.
        Schema::table('pengeluarans', function (Blueprint $table) {
            $table->index('tanggal', 'idx_pengeluaran_tanggal');
            $table->index(['kategori', 'tanggal'], 'idx_pengeluaran_kategori_tanggal');
        });

        // KF12 - Laporan Stok & Penggunaan Bahan: agregasi penggunaan per bahan,
        // join ke transaksi untuk filter periode.
        Schema::table('penggunaan_bahans', function (Blueprint $table) {
            $table->index('bahan_id', 'idx_penggunaan_bahan_id');
        });

        // KF13 - Laporan Gaji/Poin Karyawan: jumlah poin per karyawan per periode.
        Schema::table('poin_karyawans', function (Blueprint $table) {
            $table->index(['user_id', 'tanggal'], 'idx_poin_user_tanggal');
        });

        // KF13 lanjutan - lookup rekap gaji per karyawan per rentang periode.
        Schema::table('gajis', function (Blueprint $table) {
            $table->index(['user_id', 'periode_awal', 'periode_akhir'], 'idx_gaji_user_periode');
        });

        // KF14 - daftar tugas karyawan sering difilter per tanggal & status.
        Schema::table('tugas_karyawans', function (Blueprint $table) {
            $table->index(['user_id', 'tanggal'], 'idx_tugas_user_tanggal');
        });
    }

    public function down(): void
    {
        Schema::table('transaksi_pelayanans', function (Blueprint $table) {
            $table->dropIndex('idx_transaksi_tanggal');
            $table->dropIndex('idx_transaksi_user_tanggal');
        });

        Schema::table('pengeluarans', function (Blueprint $table) {
            $table->dropIndex('idx_pengeluaran_tanggal');
            $table->dropIndex('idx_pengeluaran_kategori_tanggal');
        });

        Schema::table('penggunaan_bahans', function (Blueprint $table) {
            $table->dropIndex('idx_penggunaan_bahan_id');
        });

        Schema::table('poin_karyawans', function (Blueprint $table) {
            $table->dropIndex('idx_poin_user_tanggal');
        });

        Schema::table('gajis', function (Blueprint $table) {
            $table->dropIndex('idx_gaji_user_periode');
        });

        Schema::table('tugas_karyawans', function (Blueprint $table) {
            $table->dropIndex('idx_tugas_user_tanggal');
        });
    }
};
