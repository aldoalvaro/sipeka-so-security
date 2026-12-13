<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreKaryawanRequest;
use App\Http\Requests\UpdateKaryawanRequest;
use App\Models\User;
use Illuminate\Http\Request;

class KaryawanController extends Controller
{
    // GET /api/karyawan
    public function index()
    {
        $karyawan = User::orderBy('id', 'desc')->get();

        return response()->json([
            'success' => true,
            'message' => 'Data karyawan berhasil diambil.',
            'data' => $karyawan,
        ]);
    }

    // POST /api/karyawan
    public function store(StoreKaryawanRequest $request)
    {
        $karyawan = User::create([
            'name' => $request->name,
            'username' => $request->username,
            'email' => $request->email,
            'password' => $request->password,
            'role' => $request->role,
            'status' => $request->status,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Karyawan berhasil ditambahkan.',
            'data' => $karyawan,
        ], 201);
    }

    // GET /api/karyawan/{id}
    public function show(User $karyawan)
    {
        return response()->json([
            'success' => true,
            'message' => 'Detail karyawan.',
            'data' => $karyawan,
        ]);
    }

    // PUT /api/karyawan/{id}
    public function update(UpdateKaryawanRequest $request, User $karyawan)
    {
        $data = [
            'name' => $request->name,
            'username' => $request->username,
            'email' => $request->email,
            'role' => $request->role,
            'status' => $request->status,
        ];

        // Password bersifat opsional saat update - hanya diubah kalau diisi.
        if ($request->filled('password')) {
            $data['password'] = $request->password;
        }

        $karyawan->update($data);

        return response()->json([
            'success' => true,
            'message' => 'Karyawan berhasil diperbarui.',
            'data' => $karyawan,
        ]);
    }

    // DELETE /api/karyawan/{id}
    public function destroy(User $karyawan)
    {
        $karyawan->delete();

        return response()->json([
            'success' => true,
            'message' => 'Karyawan berhasil dihapus.',
        ]);
    }
}
