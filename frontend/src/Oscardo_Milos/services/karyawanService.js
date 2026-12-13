import api from "./api";

export const getKaryawan = () => api.get("/karyawan");

export const getDetailKaryawan = (id) =>
    api.get(`/karyawan/${id}`);

export const tambahKaryawan = (data) =>
    api.post("/karyawan", data);

export const updateKaryawan = (id, data) =>
    api.put(`/karyawan/${id}`, data);

export const hapusKaryawan = (id) =>
    api.delete(`/karyawan/${id}`);