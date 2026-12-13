<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateTugasRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'user_id' => 'required|exists:users,id',
            'jenis_tugas' => 'required|in:piket,pelayanan',
            'deskripsi' => 'required|string',
            'status' => 'required|in:belum,dikerjakan,selesai',
            'tanggal' => 'required|date',
        ];
    }
}
