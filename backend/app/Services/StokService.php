<?php

namespace App\Services;

use App\Models\Bahan;

class StokService
{
    /**
     * Mengurangi stok bahan.
     */
    public function kurangiStok(Bahan $bahan, int $jumlah): bool
    {
        if ($bahan->stok < $jumlah) {
            return false;
        }

        $bahan->stok -= $jumlah;
        $bahan->save();

        return true;
    }

    /**
     * Menambah stok bahan.
     */
    public function tambahStok(Bahan $bahan, int $jumlah): void
    {
        $bahan->stok += $jumlah;
        $bahan->save();
    }

    /**
     * Mengecek apakah stok berada di bawah minimum.
     */
    public function stokRendah(Bahan $bahan): bool
    {
        return $bahan->stok <= $bahan->stok_minimum;
    }
}
