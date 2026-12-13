<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateLayananRequest extends FormRequest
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
            // Poin = persentase komisi (0-100) dari total_harga transaksi.
            'poin' => 'required|numeric|min:0|max:100',
        ];
    }
}
