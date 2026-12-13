<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Bahan extends Model
{
    protected $fillable = [
        'nama_bahan',
        'satuan',
        'stok',
        'stok_minimum',
        'tanggal_kadaluarsa',
    ];

    protected function casts(): array
    {
        return [
            'stok' => 'decimal:2',
            'stok_minimum' => 'decimal:2',
            'tanggal_kadaluarsa' => 'date',
        ];
    }

    public function layananBahan(): HasMany
    {
        return $this->hasMany(LayananBahan::class, 'bahan_id');
    }

    public function layanans(): BelongsToMany
    {
        return $this->belongsToMany(Layanan::class, 'layanan_bahan', 'bahan_id', 'layanan_id')
            ->withPivot('jumlah_digunakan');
    }

    public function penggunaanBahans(): HasMany
    {
        return $this->hasMany(PenggunaanBahan::class, 'bahan_id');
    }

    /**
     * Cek apakah stok bahan berada di bawah ambang minimum (KF07, KF15).
     * Acuan: stok < 30% dari stok_minimum yang ditetapkan manager.
     */
    public function stokRendah(): bool
    {
        if ($this->stok_minimum <= 0) {
            return false;
        }

        return $this->persentaseStok() < 30;
    }

    public function persentaseStok(): float
    {
        if ($this->stok_minimum <= 0) {
            return 100;
        }

        return round(($this->stok / $this->stok_minimum) * 100, 2);
    }
}
