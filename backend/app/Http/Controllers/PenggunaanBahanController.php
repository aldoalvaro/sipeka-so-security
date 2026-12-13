<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePenggunaanBahanRequest;
use App\Http\Requests\UpdatePenggunaanBahanRequest;
use App\Models\Bahan;
use App\Models\PenggunaanBahan;
use Illuminate\Support\Facades\DB;

class PenggunaanBahanController extends Controller
{
    // GET /api/penggunaan-bahan
    public function index()
    {
        $penggunaan = PenggunaanBahan::with(['transaksi', 'bahan'])
            ->orderBy('id', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data penggunaan bahan berhasil diambil.',
            'data' => $penggunaan,
        ]);
    }

    // POST /api/penggunaan-bahan
    // KF06 - Input penggunaan bahan + kurangi stok otomatis
    // KF07 - Tolak jika stok tidak mencukupi
    public function store(StorePenggunaanBahanRequest $request)
    {
        $bahan = Bahan::findOrFail($request->bahan_id);

        // KF07 - Validasi stok mencukupi sebelum proses
        if ($bahan->stok < $request->jumlah_digunakan) {
            return response()->json([
                'success' => false,
                'message' => 'Stok bahan tidak mencukupi. Stok tersedia: ' . $bahan->stok . ' ' . $bahan->satuan,
            ], 422);
        }

        // Bungkus dalam DB transaction agar atomic:
        // kalau salah satu gagal, keduanya dibatalkan
        $penggunaan = DB::transaction(function () use ($request, $bahan) {

            // KF06 - Simpan data penggunaan
            $penggunaan = PenggunaanBahan::create($request->validated());

            // KF06 - Kurangi stok bahan secara otomatis
            $bahan->decrement('stok', $request->jumlah_digunakan);

            // KF15 - Cek apakah stok sekarang rendah, kirim notifikasi kalau iya
            $bahan->refresh(); // ambil nilai stok terbaru setelah decrement
            if ($bahan->stokRendah()) {
                \App\Models\Notifikasi::create([
                    'user_id'  => null, // null = broadcast ke semua manager
                    'jenis'    => 'stok',
                    'pesan'    => 'Stok bahan "' . $bahan->nama_bahan . '" menipis. Sisa: ' . $bahan->stok . ' ' . $bahan->satuan . ' (' . $bahan->persentaseStok() . '% dari minimum).',
                    'dibaca'   => false,
                ]);
            }

            return $penggunaan;
        });

        return response()->json([
            'success' => true,
            'message' => 'Penggunaan bahan berhasil dicatat dan stok diperbarui.',
            'data' => $penggunaan->load(['transaksi', 'bahan']),
        ], 201);
    }

    // GET /api/penggunaan-bahan/{penggunaan_bahan}
    public function show(PenggunaanBahan $penggunaan_bahan)
    {
        return response()->json([
            'success' => true,
            'message' => 'Detail penggunaan bahan.',
            'data' => $penggunaan_bahan->load(['transaksi', 'bahan']),
        ]);
    }

    // PUT /api/penggunaan-bahan/{penggunaan_bahan}
    // Catatan: update juga harus sesuaikan kembali stok
    public function update(UpdatePenggunaanBahanRequest $request, PenggunaanBahan $penggunaan_bahan)
    {
        $bahan = $penggunaan_bahan->bahan;
        $selisih = $request->jumlah_digunakan - $penggunaan_bahan->jumlah_digunakan;

        // Kalau jumlah baru lebih besar dari yang lama, cek stok cukup tidak
        if ($selisih > 0 && $bahan->stok < $selisih) {
            return response()->json([
                'success' => false,
                'message' => 'Stok bahan tidak mencukupi untuk perubahan ini. Stok tersedia: ' . $bahan->stok . ' ' . $bahan->satuan,
            ], 422);
        }

        DB::transaction(function () use ($request, $penggunaan_bahan, $bahan, $selisih) {
            $penggunaan_bahan->update($request->validated());
            // Sesuaikan stok: kalau selisih positif kurangi, negatif tambah kembali
            if ($selisih > 0) {
                $bahan->decrement('stok', $selisih);
            } elseif ($selisih < 0) {
                $bahan->increment('stok', abs($selisih));
            }
        });

        return response()->json([
            'success' => true,
            'message' => 'Penggunaan bahan berhasil diperbarui.',
            'data' => $penggunaan_bahan->fresh()->load(['transaksi', 'bahan']),
        ]);
    }

    // DELETE /api/penggunaan-bahan/{penggunaan_bahan}
    // Saat dihapus, kembalikan stok
    public function destroy(PenggunaanBahan $penggunaan_bahan)
    {
        DB::transaction(function () use ($penggunaan_bahan) {
            // Kembalikan stok yang pernah dikurangi
            $penggunaan_bahan->bahan->increment('stok', $penggunaan_bahan->jumlah_digunakan);
            $penggunaan_bahan->delete();
        });

        return response()->json([
            'success' => true,
            'message' => 'Penggunaan bahan berhasil dihapus dan stok dikembalikan.',
        ]);
    }
}
