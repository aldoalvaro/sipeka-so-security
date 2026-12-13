import api from "./api";

export const getTransaksi = () =>
    api.get("/transaksi");

export const getDetailTransaksi = (id) =>
    api.get(`/transaksi/${id}`);

export const tambahTransaksi = (data) =>
    api.post("/transaksi", data);

export const updateTransaksi = (id, data) =>
    api.put(`/transaksi/${id}`, data);

export const hapusTransaksi = (id) =>
    api.delete(`/transaksi/${id}`);