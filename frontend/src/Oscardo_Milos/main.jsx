import React, { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./assets/tailwind.css";

import { AuthProvider } from "./context/AuthContext";
import RequireAuth from "./components/common/RequireAuth";

import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";

// Pages
const Login = lazy(() => import("./pages/Login"));
const Dashboard = lazy(() => import("./pages/Dashboard"));

const Karyawan = lazy(() => import("./pages/Karyawan"));
const Layanan = lazy(() => import("./pages/Layanan"));
const Bahan = lazy(() => import("./pages/Bahan"));

const Transaksi = lazy(() => import("./pages/Transaksi"));
const PenggunaanBahan = lazy(() => import("./pages/PenggunaanBahan"));
const Pengeluaran = lazy(() => import("./pages/Pengeluaran"));

const PoinGaji = lazy(() => import("./pages/PoinGaji"));
const Tugas = lazy(() => import("./pages/Tugas"));
const Notifikasi = lazy(() => import("./pages/Notifikasi"));

const Backup = lazy(() => import("./pages/Backup"));
const Laporan = lazy(() => import("./pages/Laporan"));

const Loading = () => (
    <div className="flex h-screen items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#10b981] border-t-transparent rounded-full animate-spin"></div>
    </div>
);

createRoot(document.getElementById("root")).render(
    <StrictMode>

        <BrowserRouter>

            <AuthProvider>

            <Suspense fallback={<Loading />}>

                <Routes>

                    {/* Login */}

                    <Route element={<AuthLayout />}>

                        <Route
                            path="/login"
                            element={<Login />}
                        />

                    </Route>

                    {/* Dashboard */}

                    <Route
                        element={
                            <RequireAuth>
                                <MainLayout />
                            </RequireAuth>
                        }
                    >

                        <Route
                            path="/"
                            element={<Dashboard />}
                        />

                        {/* Master */}

                        <Route
                            path="/karyawan"
                            element={<Karyawan />}
                        />

                        <Route
                            path="/layanan"
                            element={<Layanan />}
                        />

                        <Route
                            path="/bahan"
                            element={<Bahan />}
                        />

                        {/* Operasional */}

                        <Route
                            path="/transaksi"
                            element={<Transaksi />}
                        />

                        <Route
                            path="/penggunaan-bahan"
                            element={<PenggunaanBahan />}
                        />

                        <Route
                            path="/pengeluaran"
                            element={<Pengeluaran />}
                        />

                        {/* Manajemen */}

                        <Route
                            path="/poin-gaji"
                            element={<PoinGaji />}
                        />

                        <Route
                            path="/tugas"
                            element={<Tugas />}
                        />

                        <Route
                            path="/notifikasi"
                            element={<Notifikasi />}
                        />

                        {/* Utilitas */}

                        <Route
                            path="/backup"
                            element={<Backup />}
                        />

                        {/* Laporan */}

                        <Route
                            path="/laporan"
                            element={<Laporan />}
                        />

                    </Route>

                </Routes>

            </Suspense>

            </AuthProvider>

        </BrowserRouter>

    </StrictMode>
);