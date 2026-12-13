<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateBackupRequest;
use App\Models\Backup;
use App\Models\Bahan;
use App\Models\Layanan;
use App\Models\Pengeluaran;
use App\Models\PoinKaryawan;
use App\Models\TransaksiPelayanan;
use App\Models\TugasKaryawan;
use App\Models\User;
use Illuminate\Support\Facades\Storage;
use Carbon\Carbon;

class BackupController extends Controller
{
    // GET /api/backup
    public function index()
    {
        $backup = Backup::orderByDesc('dibuat_pada')->get();

        return response()->json([
            'success' => true,
            'message' => 'Data backup berhasil diambil.',
            'data' => $backup,
        ]);
    }

    // POST /api/backup
    // KF16 - Buat backup otomatis (tidak butuh input apa pun dari user).
    // Backup berupa file JSON berisi snapshot seluruh tabel utama.
    public function store()
    {
        $now = Carbon::now();
        $fileName = 'backups/backup_' . $now->format('Ymd_His') . '.json';

        $snapshot = [
            'dibuat_pada' => $now->toDateTimeString(),
            'users' => User::all(),
            'layanans' => Layanan::all(),
            'bahans' => Bahan::all(),
            'transaksi_pelayanans' => TransaksiPelayanan::all(),
            'pengeluarans' => Pengeluaran::all(),
            'poin_karyawans' => PoinKaryawan::all(),
            'tugas_karyawans' => TugasKaryawan::all(),
        ];

        Storage::disk('local')->put($fileName, json_encode($snapshot, JSON_PRETTY_PRINT));

        $backup = Backup::create([
            'file_path' => $fileName,
            'dibuat_pada' => $now,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Backup berhasil dibuat.',
            'data' => $backup,
        ], 201);
    }

    // GET /api/backup/{backup}
    public function show(Backup $backup)
    {
        return response()->json([
            'success' => true,
            'message' => 'Detail backup.',
            'data' => $backup,
        ]);
    }

    // GET /api/backup/{backup}/download
    public function download(Backup $backup)
    {
        if (!Storage::disk('local')->exists($backup->file_path)) {
            return response()->json([
                'success' => false,
                'message' => 'File backup tidak ditemukan di server.',
            ], 404);
        }

        return Storage::disk('local')->download($backup->file_path);
    }

    // PUT /api/backup/{backup}
    public function update(UpdateBackupRequest $request, Backup $backup)
    {
        $backup->update($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Backup berhasil diperbarui.',
            'data' => $backup,
        ]);
    }

    // DELETE /api/backup/{backup}
    public function destroy(Backup $backup)
    {
        if (Storage::disk('local')->exists($backup->file_path)) {
            Storage::disk('local')->delete($backup->file_path);
        }

        $backup->delete();

        return response()->json([
            'success' => true,
            'message' => 'Backup berhasil dihapus.',
        ]);
    }
}
