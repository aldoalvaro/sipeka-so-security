import api from "./api";

export const getBackup = () =>
    api.get("/backup");

export const getDetailBackup = (id) =>
    api.get(`/backup/${id}`);

// Endpoint download mengembalikan file mentah (bukan JSON), jadi perlu
// responseType "blob" supaya axios tidak mencoba parse sebagai JSON.
export const downloadBackup = (id) =>
    api.get(`/backup/${id}/download`, { responseType: "blob" });

export const createBackup = () =>
    api.post("/backup");

export const hapusBackup = (id) =>
    api.delete(`/backup/${id}`);