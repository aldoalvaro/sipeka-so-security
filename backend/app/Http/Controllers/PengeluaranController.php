<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePengeluaranRequest;
use App\Http\Requests\UpdatePengeluaranRequest;
use App\Models\Pengeluaran;

class PengeluaranController extends Controller
{
    // GET /api/pengeluaran
    public function index()
    {
        $pengeluaran = Pengeluaran::with('pencatat')
            ->orderBy('tanggal', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data pengeluaran berhasil diambil.',
            'data' => $pengeluaran,
        ]);
    }

    // POST /api/pengeluaran
    public function store(StorePengeluaranRequest $request)
    {
        $pengeluaran = Pengeluaran::create($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Pengeluaran berhasil ditambahkan.',
            'data' => $pengeluaran,
        ], 201);
    }

    // GET /api/pengeluaran/{pengeluaran}
    public function show(Pengeluaran $pengeluaran)
    {
        return response()->json([
            'success' => true,
            'message' => 'Detail pengeluaran.',
            'data' => $pengeluaran->load('pencatat'),
        ]);
    }

    // PUT /api/pengeluaran/{pengeluaran}
    public function update(UpdatePengeluaranRequest $request, Pengeluaran $pengeluaran)
    {
        $pengeluaran->update($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Pengeluaran berhasil diperbarui.',
            'data' => $pengeluaran,
        ]);
    }

    // DELETE /api/pengeluaran/{pengeluaran}
    public function destroy(Pengeluaran $pengeluaran)
    {
        $pengeluaran->delete();

        return response()->json([
            'success' => true,
            'message' => 'Pengeluaran berhasil dihapus.',
        ]);
    }
}
