<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreLayananRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nama_layanan' => 'required|string|max:255',
            'harga' => 'required|numeric|min:0',
            // Poin disimpan sebagai persentase komisi (0-100) dari total_harga transaksi,
            // dipakai untuk menghitung jumlah_poin karyawan secara otomatis saat transaksi dibuat.
            'poin' => 'required|numeric|min:0|max:100',
        ];
    }
}
