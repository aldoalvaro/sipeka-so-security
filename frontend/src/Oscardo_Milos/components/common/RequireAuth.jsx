import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/**
 * Bungkus route yang butuh login.
 * Kalau belum login -> redirect ke /login (dan simpan halaman tujuan supaya
 * bisa balik lagi setelah berhasil login).
 * Kalau masih proses cek token -> tampilkan loading singkat.
 */
export default function RequireAuth({ children }) {
    const { isAuthenticated, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <div className="w-12 h-12 border-4 border-[#10b981] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
}
