<?php

namespace App\Http\Controllers;

use App\Models\TransaksiPelayanan;
use Illuminate\Http\Request;

class LaporanPemasukanController extends Controller
{
    // GET /api/laporan/pemasukan
    public function index(Request $request)
    {
        $query = TransaksiPelayanan::with(['karyawan', 'layanan']);

        if ($request->filled('tanggal_awal')) {
            $query->whereDate('tanggal', '>=', $request->tanggal_awal);
        }

        if ($request->filled('tanggal_akhir')) {
            $query->whereDate('tanggal', '<=', $request->tanggal_akhir);
        }

        $data = $query->orderBy('tanggal', 'desc')->get();

        return response()->json([
            'success' => true,
            'message' => 'Laporan pemasukan berhasil diambil.',
            'total_pemasukan' => $data->sum('total_harga'),
            'jumlah_transaksi' => $data->count(),
            'data' => $data,
        ]);
    }
}
