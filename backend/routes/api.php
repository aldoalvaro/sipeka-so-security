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

    // Dashboard - data ringkasan untuk tampilan utama
    Route::get('/dashboard', [DashboardController::class, 'index']);

    // Master data
    Route::apiResource('karyawan', KaryawanController::class);
    Route::apiResource('layanan', LayananController::class);
    Route::apiResource('bahan', BahanController::class);

    // Transaksi & operasional
    Route::apiResource('transaksi', TransaksiController::class);
    Route::apiResource('penggunaan-bahan', PenggunaanBahanController::class);
    Route::apiResource('pengeluaran', PengeluaranController::class);

    // Poin & gaji
    Route::apiResource('poin-gaji', PoinGajiController::class);

    // Tugas karyawan
    Route::apiResource('tugas', TugasController::class);

    // Notifikasi & backup
    Route::apiResource('notifikasi', NotifikasiController::class);
    Route::apiResource('backup', BackupController::class);
    Route::get('/backup/{backup}/download', [BackupController::class, 'download']);

    // Laporan
    Route::get('/laporan/pemasukan', [LaporanPemasukanController::class, 'index']);
    Route::get('/laporan/pengeluaran', [LaporanPengeluaranController::class, 'index']);
    Route::get('/laporan/stok', [LaporanStokController::class, 'index']);

});
