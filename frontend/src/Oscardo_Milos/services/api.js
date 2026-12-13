import axios from "axios";

const api = axios.create({
    // Alamat API diatur lewat VITE_API_URL di file .env frontend.
    baseURL: import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000/api",
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Kalau token sudah expired/invalid, backend akan balas 401.
// Bersihkan sesi lokal dan lempar user ke halaman login.
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401 && window.location.pathname !== "/login") {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "/login";
        }

        return Promise.reject(error);
    }
);

export default api;