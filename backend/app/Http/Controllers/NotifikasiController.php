<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreNotifikasiRequest;
use App\Http\Requests\UpdateNotifikasiRequest;
use App\Models\Notifikasi;

class NotifikasiController extends Controller
{
    // GET /api/notifikasi
    public function index()
    {
        $notifikasi = Notifikasi::with('user')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data notifikasi berhasil diambil.',
            'data' => $notifikasi,
        ]);
    }

    // POST /api/notifikasi
    public function store(StoreNotifikasiRequest $request)
    {
        $notifikasi = Notifikasi::create($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Notifikasi berhasil ditambahkan.',
            'data' => $notifikasi,
        ], 201);
    }

    // GET /api/notifikasi/{notifikasi}
    public function show(Notifikasi $notifikasi)
    {
        return response()->json([
            'success' => true,
            'message' => 'Detail notifikasi.',
            'data' => $notifikasi->load('user'),
        ]);
    }

    // PUT /api/notifikasi/{notifikasi}
    public function update(UpdateNotifikasiRequest $request, Notifikasi $notifikasi)
    {
        $notifikasi->update($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Notifikasi berhasil diperbarui.',
            'data' => $notifikasi,
        ]);
    }

    // DELETE /api/notifikasi/{notifikasi}
    public function destroy(Notifikasi $notifikasi)
    {
        $notifikasi->delete();

        return response()->json([
            'success' => true,
            'message' => 'Notifikasi berhasil dihapus.',
        ]);
    }
}
