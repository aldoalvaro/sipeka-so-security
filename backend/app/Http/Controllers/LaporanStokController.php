<?php

namespace App\Http\Controllers;

use App\Models\Bahan;

class LaporanStokController extends Controller
{
    // GET /api/laporan/stok
    public function index()
    {
        $stok = Bahan::orderBy('nama_bahan')->get();

        return response()->json([
            'success' => true,
            'message' => 'Laporan stok berhasil diambil.',
            'total_bahan' => $stok->count(),
            // Pakai method stokRendah() dari Model Bahan yang sudah kita buat
            // (bukan perbandingan salah seperti sebelumnya)
            'stok_rendah' => $stok->filter(fn($b) => $b->stokRendah())->count(),
            'data' => $stok->map(function ($b) {
                return [
                    'id'                  => $b->id,
                    'nama_bahan'          => $b->nama_bahan,
                    'satuan'              => $b->satuan,
                    'stok'                => $b->stok,
                    'stok_minimum'        => $b->stok_minimum,
                    'persentase_stok'     => $b->persentaseStok(),
                    'stok_rendah'         => $b->stokRendah(),
                    'tanggal_kadaluarsa'  => $b->tanggal_kadaluarsa,
                ];
            }),
        ]);
    }
}
