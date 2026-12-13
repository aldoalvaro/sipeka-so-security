<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LayananBahan extends Model
{
    protected $table = 'layanan_bahan';

    protected $fillable = [
        'layanan_id',
        'bahan_id',
        'jumlah_digunakan',
    ];

    protected function casts(): array
    {
        return [
            'jumlah_digunakan' => 'decimal:2',
        ];
    }

    public function layanan(): BelongsTo
    {
        return $this->belongsTo(Layanan::class);
    }

    public function bahan(): BelongsTo
    {
        return $this->belongsTo(Bahan::class);
    }
}
