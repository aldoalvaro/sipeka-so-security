import api from "./api";

export const getPengeluaran = () =>
    api.get("/pengeluaran");

export const getDetailPengeluaran = (id) =>
    api.get(`/pengeluaran/${id}`);

export const tambahPengeluaran = (data) =>
    api.post("/pengeluaran", data);

export const updatePengeluaran = (id, data) =>
    api.put(`/pengeluaran/${id}`, data);

export const hapusPengeluaran = (id) =>
    api.delete(`/pengeluaran/${id}`);