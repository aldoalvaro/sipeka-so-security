import api from "./api";

// GET /api/dashboard
// Mengembalikan ringkasan karyawan, transaksi, pemasukan, pengeluaran, stok, dsb.
export const getDashboardSummary = () => api.get("/dashboard");
