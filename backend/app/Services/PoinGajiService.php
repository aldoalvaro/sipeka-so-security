<?php

namespace App\Services;

class PoinGajiService
{
    /**
     * Menghitung total gaji berdasarkan poin.
     */
    public function hitungGaji(int $totalPoin, int $nilaiPerPoin): int
    {
        return $totalPoin * $nilaiPerPoin;
    }

    /**
     * Menghitung total poin.
     */
    public function hitungPoin(array $dataPoin): int
    {
        return array_sum($dataPoin);
    }
}
