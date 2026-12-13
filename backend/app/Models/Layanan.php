<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Layanan extends Model
{
    protected $fillable = [
        'nama_layanan',
        'harga',
        'poin',
        'deskripsi',
    ];

    protected function casts(): array
    {
        return [
            'harga' => 'decimal:2',
            // Poin disimpan sebagai persentase (0-100) komisi dari harga layanan.
            'poin' => 'decimal:2',
        ];
    }

    /**
     * Hitung jumlah poin (komisi) untuk sebuah transaksi berdasarkan
     * persentase poin layanan ini terhadap total_harga transaksi.
     */
    public function hitungPoinDariHarga(float $totalHarga): int
    {
        return (int) round(($this->poin / 100) * $totalHarga);
    }

    /** Baris pivot bahan yang dibutuhkan layanan ini - KF03 */
    public function layananBahan(): HasMany
    {
        return $this->hasMany(LayananBahan::class, 'layanan_id');
    }

    /** Bahan-bahan yang dibutuhkan layanan ini (many-to-many lewat pivot) */
    public function bahans(): BelongsToMany
    {
        return $this->belongsToMany(Bahan::class, 'layanan_bahan', 'layanan_id', 'bahan_id')
            ->withPivot('jumlah_digunakan');
    }

    public function transaksiPelayanans(): HasMany
    {
        return $this->hasMany(TransaksiPelayanan::class, 'layanan_id');
    }
}
