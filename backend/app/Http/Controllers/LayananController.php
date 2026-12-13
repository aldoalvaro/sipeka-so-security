<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreLayananRequest;
use App\Http\Requests\UpdateLayananRequest;
use App\Models\Layanan;

class LayananController extends Controller
{
    // GET /api/layanan
    public function index()
    {
        $layanan = Layanan::orderBy('id', 'desc')->get();

        return response()->json([
            'success' => true,
            'message' => 'Data layanan berhasil diambil.',
            'data' => $layanan,
        ]);
    }

    // POST /api/layanan
    public function store(StoreLayananRequest $request)
    {
        $layanan = Layanan::create($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Layanan berhasil ditambahkan.',
            'data' => $layanan,
        ], 201);
    }

    // GET /api/layanan/{id}
    public function show(Layanan $layanan)
    {
        return response()->json([
            'success' => true,
            'message' => 'Detail layanan.',
            'data' => $layanan,
        ]);
    }

    // PUT /api/layanan/{id}
    public function update(UpdateLayananRequest $request, Layanan $layanan)
    {
        $layanan->update($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Layanan berhasil diperbarui.',
            'data' => $layanan,
        ]);
    }

    // DELETE /api/layanan/{id}
    public function destroy(Layanan $layanan)
    {
        $layanan->delete();

        return response()->json([
            'success' => true,
            'message' => 'Layanan berhasil dihapus.',
        ]);
    }
}
