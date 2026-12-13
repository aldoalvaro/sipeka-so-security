<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePoinGajiRequest;
use App\Http\Requests\UpdatePoinGajiRequest;
use App\Models\PoinKaryawan;

class PoinGajiController extends Controller
{
    // GET /api/poin-gaji
    public function index()
    {
        $poin = PoinKaryawan::with(['karyawan', 'transaksi.layanan'])
            ->orderBy('tanggal', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data poin karyawan berhasil diambil.',
            'data' => $poin,
        ]);
    }

    // POST /api/poin-gaji
    public function store(StorePoinGajiRequest $request)
    {
        $poin = PoinKaryawan::create($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Poin berhasil ditambahkan.',
            'data' => $poin,
        ], 201);
    }

    // GET /api/poin-gaji/{poinGaji}
    public function show(PoinKaryawan $poinGaji)
    {
        return response()->json([
            'success' => true,
            'message' => 'Detail poin karyawan.',
            'data' => $poinGaji->load(['karyawan', 'transaksi.layanan']),
        ]);
    }

    // PUT /api/poin-gaji/{poinGaji}
    public function update(UpdatePoinGajiRequest $request, PoinKaryawan $poinGaji)
    {
        $poinGaji->update($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Poin berhasil diperbarui.',
            'data' => $poinGaji,
        ]);
    }

    // DELETE /api/poin-gaji/{poinGaji}
    public function destroy(PoinKaryawan $poinGaji)
    {
        $poinGaji->delete();

        return response()->json([
            'success' => true,
            'message' => 'Poin berhasil dihapus.',
        ]);
    }
}
