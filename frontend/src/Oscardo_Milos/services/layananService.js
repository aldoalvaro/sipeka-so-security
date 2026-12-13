import api from "./api";

export const getLayanan = () =>
    api.get("/layanan");

export const getDetailLayanan = (id) =>
    api.get(`/layanan/${id}`);

export const tambahLayanan = (data) =>
    api.post("/layanan", data);

export const updateLayanan = (id, data) =>
    api.put(`/layanan/${id}`, data);

export const hapusLayanan = (id) =>
    api.delete(`/layanan/${id}`);