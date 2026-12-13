import React from "react";
import {
    MdDashboard,
    MdPeople,
    MdBusiness,
    MdCreditCard,
    MdSettings,
    MdMenuBook,
} from "react-icons/md";

import {
    FiActivity,
    FiCheckSquare,
    FiBarChart2,
} from "react-icons/fi";

import { NavLink } from "react-router-dom";

export default function Sidebar() {

    const menuClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium transition-colors ${
            isActive
                ? "bg-[#10b981] text-white shadow-sm"
                : "text-slate-500 hover:bg-slate-50"
        }`;

    return (

        <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">

            <div className="h-16 flex items-center px-6 font-bold text-lg border-b border-slate-100">

                Salon Oscardo

            </div>

            <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">

                <NavLink to="/" className={menuClass}>
                    <MdDashboard className="w-5 h-5" />
                    Dashboard
                </NavLink>

                <NavLink to="/karyawan" className={menuClass}>
                    <MdPeople className="w-5 h-5" />
                    Karyawan
                </NavLink>

                <NavLink to="/layanan" className={menuClass}>
                    <MdBusiness className="w-5 h-5" />
                    Layanan
                </NavLink>

                <NavLink to="/bahan" className={menuClass}>
                    <FiActivity className="w-5 h-5" />
                    Bahan
                </NavLink>

                <NavLink to="/transaksi" className={menuClass}>
                    <MdCreditCard className="w-5 h-5" />
                    Transaksi
                </NavLink>

                <NavLink to="/penggunaan-bahan" className={menuClass}>
                    <FiActivity className="w-5 h-5" />
                    Penggunaan Bahan
                </NavLink>

                <NavLink to="/pengeluaran" className={menuClass}>
                    <MdCreditCard className="w-5 h-5" />
                    Pengeluaran
                </NavLink>

                <NavLink to="/poin-gaji" className={menuClass}>
                    <FiBarChart2 className="w-5 h-5" />
                    Poin Gaji
                </NavLink>

                <NavLink to="/tugas" className={menuClass}>
                    <FiCheckSquare className="w-5 h-5" />
                    Tugas
                </NavLink>

                <NavLink to="/notifikasi" className={menuClass}>
                    <MdMenuBook className="w-5 h-5" />
                    Notifikasi
                </NavLink>

                <NavLink to="/backup" className={menuClass}>
                    <MdSettings className="w-5 h-5" />
                    Backup
                </NavLink>

                <NavLink to="/laporan" className={menuClass}>
                    <FiBarChart2 className="w-5 h-5" />
                    Laporan
                </NavLink>

            </nav>

        </aside>

    );

}