<?php

namespace App\Http\Controllers;

use App\Models\Pengeluaran;
use Illuminate\Http\Request;

class LaporanPengeluaranController extends Controller
{
    // GET /api/laporan/pengeluaran
    public function index(Request $request)
    {
        $query = Pengeluaran::with('pencatat');

        if ($request->filled('tanggal_awal')) {
            $query->whereDate('tanggal', '>=', $request->tanggal_awal);
        }

        if ($request->filled('tanggal_akhir')) {
            $query->whereDate('tanggal', '<=', $request->tanggal_akhir);
        }

        $data = $query->orderBy('tanggal', 'desc')->get();

        return response()->json([
            'success' => true,
            'message' => 'Laporan pengeluaran berhasil diambil.',
            'total_pengeluaran' => $data->sum('jumlah'),
            'jumlah_data' => $data->count(),
            'data' => $data,
        ]);
    }
}
