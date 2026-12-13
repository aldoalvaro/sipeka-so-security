<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateNotifikasiRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'user_id' => 'nullable|exists:users,id',
            'jenis' => 'required|string|max:100',
            'pesan' => 'required|string',
            'dibaca' => 'required|boolean',
        ];
    }
}
