<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PenggunaanBahan extends Model
{
    protected $table = 'penggunaan_bahans';

    protected $fillable = [
        'transaksi_id',
        'bahan_id',
        'jumlah_digunakan',
    ];

    protected function casts(): array
    {
        return [
            'jumlah_digunakan' => 'decimal:2',
        ];
    }

    public function transaksi(): BelongsTo
    {
        return $this->belongsTo(TransaksiPelayanan::class, 'transaksi_id');
    }

    public function bahan(): BelongsTo
    {
        return $this->belongsTo(Bahan::class);
    }
}
