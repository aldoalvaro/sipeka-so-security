import api from "./api";

export const getTugas = () =>
    api.get("/tugas");

export const getDetailTugas = (id) =>
    api.get(`/tugas/${id}`);

export const tambahTugas = (data) =>
    api.post("/tugas", data);

export const updateTugas = (id, data) =>
    api.put(`/tugas/${id}`, data);

export const hapusTugas = (id) =>
    api.delete(`/tugas/${id}`);