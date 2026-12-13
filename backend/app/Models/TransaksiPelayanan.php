<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TransaksiPelayanan extends Model
{
    protected $table = 'transaksi_pelayanans';

    protected $fillable = [
        'user_id',
        'layanan_id',
        'nama_pelanggan',
        'total_harga',
        'tanggal',
    ];

    protected function casts(): array
    {
        return [
            'total_harga' => 'decimal:2',
            'tanggal' => 'date',
        ];
    }

    /** Karyawan yang mengerjakan pelayanan ini - KF05 */
    public function karyawan(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function layanan(): BelongsTo
    {
        return $this->belongsTo(Layanan::class);
    }

    public function penggunaanBahans(): HasMany
    {
        return $this->hasMany(PenggunaanBahan::class, 'transaksi_id');
    }

    public function poinKaryawans(): HasMany
    {
        return $this->hasMany(PoinKaryawan::class, 'transaksi_id');
    }
}
