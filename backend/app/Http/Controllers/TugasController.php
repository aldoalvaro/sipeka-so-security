<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTugasRequest;
use App\Http\Requests\UpdateTugasRequest;
use App\Models\TugasKaryawan;

class TugasController extends Controller
{
    // GET /api/tugas
    public function index()
    {
        $tugas = TugasKaryawan::with('karyawan')
            ->orderBy('tanggal', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data tugas berhasil diambil.',
            'data' => $tugas,
        ]);
    }

    // POST /api/tugas
    public function store(StoreTugasRequest $request)
    {
        $tugas = TugasKaryawan::create($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Tugas berhasil ditambahkan.',
            'data' => $tugas,
        ], 201);
    }

    // GET /api/tugas/{tugas}
    public function show(TugasKaryawan $tugas)
    {
        return response()->json([
            'success' => true,
            'message' => 'Detail tugas.',
            'data' => $tugas->load('karyawan'),
        ]);
    }

    // PUT /api/tugas/{tugas}
    public function update(UpdateTugasRequest $request, TugasKaryawan $tugas)
    {
        $tugas->update($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Tugas berhasil diperbarui.',
            'data' => $tugas,
        ]);
    }

    // DELETE /api/tugas/{tugas}
    public function destroy(TugasKaryawan $tugas)
    {
        $tugas->delete();

        return response()->json([
            'success' => true,
            'message' => 'Tugas berhasil dihapus.',
        ]);
    }
}
