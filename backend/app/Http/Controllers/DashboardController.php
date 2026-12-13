<?php

namespace App\Http\Controllers;

use App\Models\Bahan;
use App\Models\Pengeluaran;
use App\Models\PoinKaryawan;
use App\Models\TransaksiPelayanan;
use App\Models\User;
use Carbon\Carbon;

class DashboardController extends Controller
{
    // GET /api/dashboard
    // Mengembalikan semua data ringkasan yang dibutuhkan halaman Dashboard
    public function index()
    {
        $bulanIni = Carbon::now()->month;
        $tahunIni = Carbon::now()->year;

        // Total karyawan aktif (bukan cuti/izin)
        $totalKaryawan = User::where('role', 'karyawan')->count();
        $karyawanAktif = User::where('role', 'karyawan')
            ->whereIn('status', ['senggang', 'bekerja'])
            ->count();

        // Transaksi & pemasukan bulan ini
        $transaksiQuery = TransaksiPelayanan::whereMonth('tanggal', $bulanIni)
            ->whereYear('tanggal', $tahunIni);
        $totalTransaksiBulanIni = $transaksiQuery->count();
        $totalPemasukanBulanIni = $transaksiQuery->sum('total_harga');

        // Pengeluaran bulan ini
        $totalPengeluaranBulanIni = Pengeluaran::whereMonth('tanggal', $bulanIni)
            ->whereYear('tanggal', $tahunIni)
            ->sum('jumlah');

        // Stok bahan - cek yang rendah
        $semuaBahan = Bahan::all();
        $bahanStokRendah = $semuaBahan->filter(fn($b) => $b->stokRendah());

        // 5 transaksi terbaru untuk tabel di dashboard
        $transaksiTerbaru = TransaksiPelayanan::with(['karyawan', 'layanan'])
            ->orderBy('tanggal', 'desc')
            ->limit(5)
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data dashboard berhasil diambil.',
            'data' => [
                'karyawan' => [
                    'total'  => $totalKaryawan,
                    'aktif'  => $karyawanAktif,
                ],
                'transaksi_bulan_ini' => $totalTransaksiBulanIni,
                'pemasukan_bulan_ini' => $totalPemasukanBulanIni,
                'pengeluaran_bulan_ini' => $totalPengeluaranBulanIni,
                'laba_bulan_ini' => $totalPemasukanBulanIni - $totalPengeluaranBulanIni,
                'stok' => [
                    'total_bahan'  => $semuaBahan->count(),
                    'stok_rendah'  => $bahanStokRendah->count(),
                    'daftar_stok_rendah' => $bahanStokRendah->values()->map(fn($b) => [
                        'nama_bahan'      => $b->nama_bahan,
                        'stok'            => $b->stok,
                        'satuan'          => $b->satuan,
                        'persentase_stok' => $b->persentaseStok(),
                    ]),
                ],
                'transaksi_terbaru' => $transaksiTerbaru,
            ],
        ]);
    }
}
