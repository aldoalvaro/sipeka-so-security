<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTransaksiRequest;
use App\Http\Requests\UpdateTransaksiRequest;
use App\Models\Layanan;
use App\Models\PoinKaryawan;
use App\Models\TransaksiPelayanan;
use Illuminate\Support\Facades\DB;

class TransaksiController extends Controller
{
    // GET /api/transaksi
    public function index()
    {
        $transaksi = TransaksiPelayanan::with(['karyawan', 'layanan'])
            ->orderBy('id', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data transaksi berhasil diambil.',
            'data' => $transaksi,
        ]);
    }

    // POST /api/transaksi
    // KF05 + KF09 - Simpan transaksi, lalu otomatis catat poin karyawan
    // berdasarkan persentase poin (%) yang ada di layanan terkait.
    public function store(StoreTransaksiRequest $request)
    {
        $transaksi = DB::transaction(function () use ($request) {
            $transaksi = TransaksiPelayanan::create($request->validated());

            $this->buatPoinOtomatis($transaksi);

            return $transaksi;
        });

        return response()->json([
            'success' => true,
            'message' => 'Transaksi berhasil ditambahkan.',
            'data' => $transaksi->load(['karyawan', 'layanan']),
        ], 201);
    }

    // GET /api/transaksi/{transaksi}
    public function show(TransaksiPelayanan $transaksi)
    {
        return response()->json([
            'success' => true,
            'message' => 'Detail transaksi.',
            'data' => $transaksi->load(['karyawan', 'layanan']),
        ]);
    }

    // PUT /api/transaksi/{transaksi}
    // Kalau karyawan/layanan/total_harga berubah, poin otomatis dihitung ulang.
    public function update(UpdateTransaksiRequest $request, TransaksiPelayanan $transaksi)
    {
        DB::transaction(function () use ($request, $transaksi) {
            $transaksi->update($request->validated());

            // Hapus poin otomatis lama yang terikat transaksi ini, lalu buat ulang
            // sesuai data transaksi terbaru (menghindari poin ganda/basi).
            PoinKaryawan::where('transaksi_id', $transaksi->id)
                ->where('keterangan', 'like', 'Poin otomatis%')
                ->delete();

            $this->buatPoinOtomatis($transaksi->fresh());
        });

        return response()->json([
            'success' => true,
            'message' => 'Transaksi berhasil diperbarui.',
            'data' => $transaksi->fresh()->load(['karyawan', 'layanan']),
        ]);
    }

    // DELETE /api/transaksi/{transaksi}
    // Kembalikan stok bahan yang sempat terpakai sebelum transaksi (dan
    // penggunaan_bahans/poin_karyawans terkait, lewat cascade) dihapus.
    public function destroy(TransaksiPelayanan $transaksi)
    {
        DB::transaction(function () use ($transaksi) {
            foreach ($transaksi->penggunaanBahans as $penggunaan) {
                $penggunaan->bahan?->increment('stok', $penggunaan->jumlah_digunakan);
            }

            $transaksi->delete();
        });

        return response()->json([
            'success' => true,
            'message' => 'Transaksi berhasil dihapus.',
        ]);
    }

    /**
     * KF09 - Buat catatan poin karyawan otomatis dari sebuah transaksi,
     * dihitung dari persentase `poin` (%) milik layanan terkait dikali total_harga.
     */
    private function buatPoinOtomatis(TransaksiPelayanan $transaksi): void
    {
        $layanan = $transaksi->layanan ?? Layanan::find($transaksi->layanan_id);

        if (!$layanan) {
            return;
        }

        $jumlahPoin = $layanan->hitungPoinDariHarga((float) $transaksi->total_harga);

        if ($jumlahPoin <= 0) {
            return;
        }

        PoinKaryawan::create([
            'user_id' => $transaksi->user_id,
            'transaksi_id' => $transaksi->id,
            'jumlah_poin' => $jumlahPoin,
            'keterangan' => 'Poin otomatis dari transaksi #' . $transaksi->id
                . ' (' . $layanan->nama_layanan . ', ' . $layanan->poin . '%)',
            'tanggal' => $transaksi->tanggal,
        ]);
    }
}
