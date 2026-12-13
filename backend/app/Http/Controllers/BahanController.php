<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBahanRequest;
use App\Http\Requests\UpdateBahanRequest;
use App\Models\Bahan;

class BahanController extends Controller
{
    // GET /api/bahan
    public function index()
    {
        $bahan = Bahan::orderBy('id', 'desc')->get();

        // KF07/KF15 - Sertakan info persentase stok & status stok rendah
        // supaya frontend tidak perlu menghitung ulang secara manual.
        $bahan->each(function ($b) {
            $b->persentase_stok = $b->persentaseStok();
            $b->stok_rendah = $b->stokRendah();
        });

        return response()->json([
            'success' => true,
            'message' => 'Data bahan berhasil diambil.',
            'data' => $bahan,
        ]);
    }

    // POST /api/bahan
    public function store(StoreBahanRequest $request)
    {
        $bahan = Bahan::create($request->validated());
        $bahan->persentase_stok = $bahan->persentaseStok();
        $bahan->stok_rendah = $bahan->stokRendah();

        return response()->json([
            'success' => true,
            'message' => 'Bahan berhasil ditambahkan.',
            'data' => $bahan,
        ], 201);
    }

    // GET /api/bahan/{bahan}
    public function show(Bahan $bahan)
    {
        $bahan->persentase_stok = $bahan->persentaseStok();
        $bahan->stok_rendah = $bahan->stokRendah();

        return response()->json([
            'success' => true,
            'message' => 'Detail bahan berhasil diambil.',
            'data' => $bahan,
        ]);
    }

    // PUT /api/bahan/{bahan}
    public function update(UpdateBahanRequest $request, Bahan $bahan)
    {
        $bahan->update($request->validated());
        $bahan->persentase_stok = $bahan->persentaseStok();
        $bahan->stok_rendah = $bahan->stokRendah();

        return response()->json([
            'success' => true,
            'message' => 'Data bahan berhasil diperbarui.',
            'data' => $bahan,
        ]);
    }

    // DELETE /api/bahan/{bahan}
    public function destroy(Bahan $bahan)
    {
        $bahan->delete();

        return response()->json([
            'success' => true,
            'message' => 'Data bahan berhasil dihapus.',
        ]);
    }
}
