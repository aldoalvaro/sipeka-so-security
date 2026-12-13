<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PoinKaryawan extends Model
{
    protected $fillable = [
        'user_id',
        'transaksi_id',
        'jumlah_poin',
        'keterangan',
        'tanggal',
    ];

    protected function casts(): array
    {
        return [
            'jumlah_poin' => 'integer',
            'tanggal' => 'date',
        ];
    }

    public function karyawan(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function transaksi(): BelongsTo
    {
        return $this->belongsTo(TransaksiPelayanan::class, 'transaksi_id');
    }
}
