import api from "./api";

export const getPenggunaanBahan = () =>
    api.get("/penggunaan-bahan");

export const getDetailPenggunaanBahan = (id) =>
    api.get(`/penggunaan-bahan/${id}`);

export const tambahPenggunaanBahan = (data) =>
    api.post("/penggunaan-bahan", data);

export const updatePenggunaanBahan = (id, data) =>
    api.put(`/penggunaan-bahan/${id}`, data);

export const hapusPenggunaanBahan = (id) =>
    api.delete(`/penggunaan-bahan/${id}`);