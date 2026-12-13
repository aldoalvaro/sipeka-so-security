<?php

namespace App\Services;

use App\Models\Notifikasi;

class NotifikasiService
{
    /**
     * Membuat notifikasi baru.
     */
    public function buat(array $data): Notifikasi
    {
        return Notifikasi::create($data);
    }

    /**
     * Menandai notifikasi telah dibaca.
     */
    public function tandaiDibaca(Notifikasi $notifikasi): void
    {
        $notifikasi->dibaca = true;
        $notifikasi->save();
    }
}
