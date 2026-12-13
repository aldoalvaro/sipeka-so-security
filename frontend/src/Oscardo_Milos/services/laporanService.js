import api from "./api";

export const laporanPemasukan = (params = {}) =>
    api.get("/laporan/pemasukan", { params });

export const laporanPengeluaran = (params = {}) =>
    api.get("/laporan/pengeluaran", { params });

export const laporanStok = () =>
    api.get("/laporan/stok");