<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateTransaksiRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'user_id' => 'required|exists:users,id',
            'layanan_id' => 'required|exists:layanans,id',
            'nama_pelanggan' => 'required|string|max:255',
            'total_harga' => 'required|numeric|min:0',
            'tanggal' => 'required|date',
        ];
    }
}
