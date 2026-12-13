import { createContext, useContext, useEffect, useState } from "react";
import { login as loginRequest, logout as logoutRequest, me } from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem("user");
        return stored ? JSON.parse(stored) : null;
    });

    const [token, setToken] = useState(() => localStorage.getItem("token"));

    // loading = true while we're still verifying the stored token on first load
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const verify = async () => {
            const storedToken = localStorage.getItem("token");

            if (!storedToken) {
                setLoading(false);
                return;
            }

            try {
                // Pastikan token masih valid di backend, sekaligus refresh data user
                const response = await me();
                setUser(response.data.user ?? response.data.data ?? response.data);
                localStorage.setItem(
                    "user",
                    JSON.stringify(response.data.user ?? response.data.data ?? response.data)
                );
            } catch (error) {
                // Token tidak valid / expired
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                setToken(null);
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        verify();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const login = async (credentials) => {
        const response = await loginRequest(credentials);

        const newToken = response.data.token;
        const newUser = response.data.user;

        localStorage.setItem("token", newToken);
        localStorage.setItem("user", JSON.stringify(newUser));

        setToken(newToken);
        setUser(newUser);

        return response;
    };

    const logout = async () => {
        try {
            await logoutRequest();
        } catch (error) {
            console.log(error);
        } finally {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            setToken(null);
            setUser(null);
        }
    };

    const value = {
        user,
        token,
        isAuthenticated: Boolean(token),
        loading,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth harus dipakai di dalam <AuthProvider>.");
    }

    return context;
}
