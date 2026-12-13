import api from "./api";

export const getNotifikasi = () =>
    api.get("/notifikasi");

export const getDetailNotifikasi = (id) =>
    api.get(`/notifikasi/${id}`);

export const updateNotifikasi = (id, data) =>
    api.put(`/notifikasi/${id}`, data);

export const hapusNotifikasi = (id) =>
    api.delete(`/notifikasi/${id}`);