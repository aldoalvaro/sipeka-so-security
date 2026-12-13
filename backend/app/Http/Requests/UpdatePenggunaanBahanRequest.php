<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePenggunaanBahanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'transaksi_id' => 'required|exists:transaksi_pelayanans,id',
            'bahan_id' => 'required|exists:bahans,id',
            'jumlah_digunakan' => 'required|numeric|min:0.01',
        ];
    }
}
