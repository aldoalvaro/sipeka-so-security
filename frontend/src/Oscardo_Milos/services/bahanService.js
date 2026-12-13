import api from "./api";

export const getBahan = () =>
    api.get("/bahan");

export const getDetailBahan = (id) =>
    api.get(`/bahan/${id}`);

export const tambahBahan = (data) =>
    api.post("/bahan", data);

export const updateBahan = (id, data) =>
    api.put(`/bahan/${id}`, data);

export const hapusBahan = (id) =>
    api.delete(`/bahan/${id}`);