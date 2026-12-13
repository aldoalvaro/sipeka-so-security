# Struktur Database — SIPEKA SO (Sistem Pengelolaan Keuangan Salon Oscardo)

Dokumen ini dibuat oleh Aldo (bagian Database) untuk dipakai Andi (Backend/Controllers)
dan Haikal (Frontend/React) sebagai acuan nama tabel, kolom, dan relasi.

Semua tabel pakai `id`, `created_at`, `updated_at` standar Laravel kecuali disebutkan lain.

---

## 1. `users`
Akun manager & karyawan (KF01, KF02, KnF11, KnF12).

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | bigint | PK |
| name | string | Nama lengkap |
| username | string, unique | Login alternatif selain email |
| email | string, unique | Login utama |
| password | string | Di-hash otomatis (cast `hashed`) |
| role | enum: `manager`, `karyawan` | Default `karyawan` |
| status | enum: `senggang`, `bekerja`, `cuti`, `izin` | Default `senggang` (KF02) |

**Relasi model `User`:**
- `transaksiPelayanans()` → hasMany `TransaksiPelayanan` (karyawan pelaksana)
- `poinKaryawans()` → hasMany `PoinKaryawan`
- `gajis()` → hasMany `Gaji`
- `tugasKaryawans()` → hasMany `TugasKaryawan`
- `pengeluarans()` → hasMany `Pengeluaran` (lewat kolom `dicatat_oleh`)
- `notifikasis()` → hasMany `Notifikasi`

**Catatan untuk Andi:** dipakai untuk Sanctum auth. `isManager()` dan `isKaryawan()` sudah ada sebagai helper method di model, tinggal dipanggil di middleware/controller.

---

## 2. `layanans`
Data layanan salon (KF03).

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | bigint | PK |
| nama_layanan | string | |
| harga | decimal(10,2) | |
| poin | integer, default 0 | Nilai poin per layanan |
| deskripsi | text, nullable | |

**Relasi:** `bahans()` → belongsToMany `Bahan` lewat pivot `layanan_bahan` (ada kolom tambahan `jumlah_digunakan` di pivot).

---

## 3. `bahans`
Data bahan & stok (KF04, KF07).

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | bigint | PK |
| nama_bahan | string | |
| satuan | string | mis. "ml", "pcs" |
| stok | decimal(10,2), default 0 | |
| stok_minimum | decimal(10,2), default 0 | Ambang batas yang diset manager |
| tanggal_kadaluarsa | date, nullable | |

**Relasi:** `layanans()` → belongsToMany `Layanan` lewat pivot `layanan_bahan`.

**Method penting untuk Andi (logic KF07/KF15):**
- `$bahan->stokRendah()` → bool, true jika stok < 30% dari `stok_minimum`
- `$bahan->persentaseStok()` → float, persentase stok saat ini terhadap `stok_minimum`

---

## 4. `layanan_bahan` (tabel pivot)
Bahan apa saja + jumlahnya yang dibutuhkan untuk satu layanan (KF03).

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | bigint | PK |
| layanan_id | FK → layanans | |
| bahan_id | FK → bahans | |
| jumlah_digunakan | decimal(10,2) | |

Unique constraint di `(layanan_id, bahan_id)` — satu bahan tidak bisa didaftarkan dua kali untuk layanan yang sama.

Model: `LayananBahan`. **Catatan:** nama tabel `layanan_bahan` (tanpa tambahan "s"), jangan disamakan dengan nama model.

---

## 5. `transaksi_pelayanans`
Transaksi pelayanan ke pelanggan (KF05).

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | bigint | PK |
| user_id | FK → users | **Karyawan yang mengerjakan pelayanan** |
| layanan_id | FK → layanans | |
| nama_pelanggan | string, nullable | |
| total_harga | decimal(10,2) | |
| tanggal | date | |

**Penting untuk Andi:** `user_id` di sini adalah karyawan pelaksana, bukan manager pencatat. Kalau butuh tahu siapa manager yang input transaksi, ambil dari `auth()->user()` saat request masuk (tidak disimpan terpisah di tabel ini).

**Relasi:** `karyawan()` belongsTo `User`, `layanan()` belongsTo `Layanan`, `penggunaanBahans()` hasMany, `poinKaryawans()` hasMany.

---

## 6. `penggunaan_bahans`
Detail bahan yang benar-benar terpakai per transaksi (KF06, KF07).

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | bigint | PK |
| transaksi_id | FK → transaksi_pelayanans | |
| bahan_id | FK → bahans | |
| jumlah_digunakan | decimal(10,2) | |

**Logic untuk Andi (KF06/KF07):** setiap insert ke tabel ini harus otomatis mengurangi `bahans.stok`, dan ditolak (validasi) kalau `jumlah_digunakan` > stok yang tersisa. Sebaiknya dibungkus dalam DB transaction di Controller/Service biar atomic.

---

## 7. `pengeluarans`
Pengeluaran operasional (KF08).

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | bigint | PK |
| kategori | enum: `listrik`, `air`, `bahan`, `maintenance`, `lainnya` | |
| deskripsi | string | |
| jumlah | decimal(10,2) | |
| tanggal | date | |
| dicatat_oleh | FK → users | Manager yang input |

**Relasi:** `pencatat()` belongsTo `User`.

---

## 8. `poin_karyawans`
Poin kinerja per karyawan (KF09, UC06).

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | bigint | PK |
| user_id | FK → users | Karyawan penerima poin |
| transaksi_id | FK → transaksi_pelayanans, **nullable** | Boleh kosong untuk poin manual |
| jumlah_poin | integer | |
| keterangan | string, nullable | |
| tanggal | date | |

**Catatan untuk Andi:** `transaksi_id` nullable supaya manager bisa kasih poin tanpa harus terikat satu transaksi spesifik (misal bonus kinerja).

---

## 9. `gajis`
Rekap gaji per periode, hasil agregasi dari `poin_karyawans` (KF13).

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | bigint | PK |
| user_id | FK → users | |
| periode_awal | date | |
| periode_akhir | date | |
| total_poin | integer, default 0 | |
| total_gaji | decimal(10,2), default 0 | |

Unique constraint di `(user_id, periode_awal, periode_akhir)` — satu karyawan tidak bisa punya 2 rekap gaji untuk periode yang sama persis.

**Catatan untuk Andi:** tabel ini idealnya diisi lewat proses kalkulasi (Service `PoinGajiService`) yang menjumlahkan `poin_karyawans` dalam rentang tanggal, bukan diinput manual.

---

## 10. `tugas_karyawans`
Penugasan karyawan (KF14, UC012).

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | bigint | PK |
| user_id | FK → users | Karyawan yang ditugaskan |
| jenis_tugas | enum: `piket`, `pelayanan` | |
| deskripsi | string | |
| status | enum: `belum`, `dikerjakan`, `selesai` | Default `belum` |
| tanggal | date | |

Karyawan bisa update kolom `status` sendiri (sesuai UC012: "karyawan memperbarui status penyelesaian tugas").

---

## 11. `notifikasis`
Notifikasi sistem (KF15).

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | bigint | PK |
| user_id | FK → users, **nullable** | Null = notifikasi global (semua manager) |
| jenis | enum: `stok`, `tugas`, `status` | |
| pesan | string | |
| dibaca | boolean, default false | |

**Catatan untuk Andi:** dipakai untuk notifikasi stok rendah, info tugas, dan status proses sesuai KF15. `user_id` null artinya broadcast ke semua manager — handle ini di query (`whereNull('user_id')->orWhere('user_id', auth()->id())`).

---

## 12. `backups`
Riwayat backup data (KF16).

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | bigint | PK |
| file_path | string | |
| dibuat_pada | timestamp, default `now()` | |

**Catatan penting:** tabel ini **tidak punya** `created_at`/`updated_at` — model `Backup` sudah di-set `$timestamps = false`. Jangan dipanggil `$backup->touch()` atau semacamnya.

---

## Ringkasan akun seeder (untuk login testing)

| Role | Email | Username | Password |
|---|---|---|---|
| Manager | manager@oscardo.com | manager1 | password123 |
| Karyawan | karyawan1@oscardo.com | karyawan1 | password123 |
| Karyawan | karyawan2@oscardo.com | karyawan2 | password123 |

## Cara setup di lokal masing-masing

```bash
composer install
cp .env.example .env
php artisan key:generate
# atur DB_* di .env sesuai MySQL lokal masing-masing
php artisan migrate:fresh --seed
```

Kalau ada migration yang gagal saat di run ulang oleh Andi/Haikal di laptop masing-masing,
kemungkinan besar karena urutan dependency FK — semua migration tabel baru sudah saya beri
timestamp urut manual (010001 sampai 010011) supaya eksekusinya benar:
layanans → bahans → layanan_bahan → transaksi_pelayanans → penggunaan_bahans → pengeluarans
→ poin_karyawans → gajis → tugas_karyawans → notifikasis → backups.

Jangan rename file migration ini tanpa koordinasi, karena urutan nama file = urutan eksekusi.

---

## Update Pertemuan 2 — Indexing untuk performa laporan (KnF02)

File baru: `2026_06_22_012130_add_indexes_for_reporting_performance.php`

Menambahkan index di kolom yang dipakai untuk laporan (KF10-KF13), supaya query laporan
tetap cepat (target < 5 detik) walau data sudah banyak:

| Tabel | Index | Dipakai untuk |
|---|---|---|
| transaksi_pelayanans | `tanggal` | KF10 — Laporan Pemasukan (semua transaksi per periode) |
| transaksi_pelayanans | `(user_id, tanggal)` | Laporan transaksi per karyawan per periode |
| pengeluarans | `tanggal` | KF11 — Laporan Pengeluaran per periode |
| pengeluarans | `(kategori, tanggal)` | Laporan pengeluaran per kategori per periode |
| penggunaan_bahans | `bahan_id` | KF12 — Agregasi penggunaan per bahan |
| poin_karyawans | `(user_id, tanggal)` | KF13 — Total poin karyawan per periode |
| gajis | `(user_id, periode_awal, periode_akhir)` | KF13 — Lookup rekap gaji per karyawan |
| tugas_karyawans | `(user_id, tanggal)` | KF14 — Daftar tugas per karyawan per tanggal |

**Catatan untuk Andi:** kalau bikin query laporan di Controller, pastikan WHERE clause-nya
benar-benar pakai kolom yang sudah di-index ini supaya MySQL benar-benar memanfaatkannya.
Contoh yang efisien:
```php
TransaksiPelayanan::whereBetween('tanggal', [$awal, $akhir])->get();
// atau kalau filter per karyawan juga:
TransaksiPelayanan::where('user_id', $id)->whereBetween('tanggal', [$awal, $akhir])->get();
```

Cara apply ke database yang sudah ada datanya (tidak perlu fresh):
```bash
php artisan migrate
```

