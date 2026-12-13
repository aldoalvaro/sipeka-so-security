import api from "./api";

export const getPoinGaji = () =>
    api.get("/poin-gaji");

export const getDetailPoinGaji = (id) =>
    api.get(`/poin-gaji/${id}`);

export const tambahPoinGaji = (data) =>
    api.post("/poin-gaji", data);

export const updatePoinGaji = (id, data) =>
    api.put(`/poin-gaji/${id}`, data);

export const hapusPoinGaji = (id) =>
    api.delete(`/poin-gaji/${id}`);