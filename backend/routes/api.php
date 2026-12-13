<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\KaryawanController;
use App\Http\Controllers\LayananController;
use App\Http\Controllers\BahanController;
use App\Http\Controllers\TransaksiController;
use App\Http\Controllers\PenggunaanBahanController;
use App\Http\Controllers\PengeluaranController;
use App\Http\Controllers\PoinGajiController;
use App\Http\Controllers\LaporanPemasukanController;
use App\Http\Controllers\LaporanPengeluaranController;
use App\Http\Controllers\LaporanStokController;
use App\Http\Controllers\TugasController;
use App\Http\Controllers\NotifikasiController;
use App\Http\Controllers\BackupController;
use App\Http\Controllers\DashboardController;

// Satu-satunya route yang boleh diakses tanpa login
Route::post('/login', [AuthController::class, 'login']);

// Semua route di bawah ini wajib login (KnF11, KnF12)
Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // ---------- Dapat diakses manager dan karyawan ----------
    Route::get('/dashboard', [DashboardController::class, 'index']);

    // Data referensi (baca saja) untuk form transaksi & penggunaan bahan
    Route::apiResource('layanan', LayananController::class)->only(['index', 'show']);
    Route::apiResource('bahan', BahanController::class)->only(['index', 'show']);

    // Operasional harian karyawan (KF05, KF06)
    Route::apiResource('transaksi', TransaksiController::class);
    Route::apiResource('penggunaan-bahan', PenggunaanBahanController::class);

    // Karyawan melihat poin dan tugasnya, serta memperbarui status tugas (KF13, KF14)
    Route::apiResource('poin-gaji', PoinGajiController::class)->only(['index', 'show']);
    Route::apiResource('tugas', TugasController::class)->only(['index', 'show', 'update']);

    Route::apiResource('notifikasi', NotifikasiController::class);

    // ---------- Khusus manager (KnF12, cacat D-01) ----------
    Route::middleware('role.manager')->group(function () {
        Route::apiResource('karyawan', KaryawanController::class);
        Route::apiResource('layanan', LayananController::class)->only(['store', 'update', 'destroy']);
        Route::apiResource('bahan', BahanController::class)->only(['store', 'update', 'destroy']);
        Route::apiResource('pengeluaran', PengeluaranController::class);
        Route::apiResource('poin-gaji', PoinGajiController::class)->only(['store', 'update', 'destroy']);
        Route::apiResource('tugas', TugasController::class)->only(['store', 'destroy']);

        Route::apiResource('backup', BackupController::class);
        Route::get('/backup/{backup}/download', [BackupController::class, 'download']);

        Route::get('/laporan/pemasukan', [LaporanPemasukanController::class, 'index']);
        Route::get('/laporan/pengeluaran', [LaporanPengeluaranController::class, 'index']);
        Route::get('/laporan/stok', [LaporanStokController::class, 'index']);
    });

});
