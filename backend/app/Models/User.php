<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Relations\HasMany;

class User extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $fillable = [
        'name',
        'username',
        'email',
        'password',
        'role',
        'status',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Laravel 10 hanya membaca properti $casts (method casts() baru dikenal di Laravel 11),
     * sehingga sebelumnya password tersimpan plaintext (cacat D-02 / CWE-256).
     */
    protected $casts = [
        'password' => 'hashed',
    ];

    public function isManager(): bool
    {
        return $this->role === 'manager';
    }

    public function isKaryawan(): bool
    {
        return $this->role === 'karyawan';
    }

    /** Transaksi yang dikerjakan user ini (karyawan pelaksana) - KF05 */
    public function transaksiPelayanans(): HasMany
    {
        return $this->hasMany(TransaksiPelayanan::class, 'user_id');
    }

    /** Poin kinerja yang diperoleh user ini - KF09 */
    public function poinKaryawans(): HasMany
    {
        return $this->hasMany(PoinKaryawan::class, 'user_id');
    }

    /** Rekap gaji per periode milik user ini - KF13 */
    public function gajis(): HasMany
    {
        return $this->hasMany(Gaji::class, 'user_id');
    }

    /** Tugas yang diberikan ke user ini - KF14 */
    public function tugasKaryawans(): HasMany
    {
        return $this->hasMany(TugasKaryawan::class, 'user_id');
    }

    /** Pengeluaran yang dicatat oleh user ini - KF08 */
    public function pengeluarans(): HasMany
    {
        return $this->hasMany(Pengeluaran::class, 'dicatat_oleh');
    }

    /** Notifikasi untuk user ini - KF15 */
    public function notifikasis(): HasMany
    {
        return $this->hasMany(Notifikasi::class, 'user_id');
    }
}
