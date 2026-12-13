import { useEffect, useState } from "react";

import PageHeader from "../components/common/PageHeader";
import SearchBar from "../components/common/SearchBar";
import DataTable from "../components/common/DataTable";

import {
    getNotifikasi,
    updateNotifikasi,
    hapusNotifikasi,
} from "../services/notifikasiService";

export default function Notifikasi() {

    const [data, setData] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadData();

    }, []);

    const loadData = async () => {

        try {

            const response = await getNotifikasi();

            setData(response.data.data);

        } catch (error) {

            console.log(error);

        }

        setLoading(false);

    };

    const toggleDibaca = async (row) => {
        try {
            // Request update mewajibkan jenis & pesan, jadi kirim ulang
            // seluruh field dengan status dibaca yang dibalik.
            await updateNotifikasi(row.id, {
                user_id: row.user_id,
                jenis: row.jenis,
                pesan: row.pesan,
                dibaca: !row.dibaca,
            });
            loadData();
        } catch (error) {
            console.log(error);
            alert("Gagal memperbarui status notifikasi.");
        }
    };

    const handleHapus = async (row) => {
        if (!window.confirm("Hapus notifikasi ini?")) return;

        try {
            await hapusNotifikasi(row.id);
            loadData();
        } catch (error) {
            console.log(error);
            alert("Gagal menghapus notifikasi.");
        }
    };

    const filteredData = data.filter((item) =>

        JSON.stringify(item)
            .toLowerCase()
            .includes(search.toLowerCase())

    );

    const columns = [

        {
            key: "user_id",
            label: "Ditujukan Kepada",
            render: (row) => row.user?.name || "Semua Manager",
        },

        {
            key: "jenis",
            label: "Jenis",
        },

        {
            key: "pesan",
            label: "Pesan",
        },

        {
            key: "dibaca",
            label: "Status",
            render: (row) => (
                <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        row.dibaca
                            ? "bg-emerald-100 text-emerald-600"
                            : "bg-amber-100 text-amber-600"
                    }`}
                >
                    {row.dibaca ? "Sudah Dibaca" : "Belum Dibaca"}
                </span>
            ),
        },

        {
            key: "created_at",
            label: "Waktu",
            render: (row) =>
                row.created_at
                    ? new Date(row.created_at).toLocaleString("id-ID")
                    : "-",
        },

    ];

    return (

        <div className="space-y-6">

            <PageHeader
                title="Notifikasi"
                description="Daftar notifikasi sistem"
            />

            <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Cari notifikasi..."
            />

            <DataTable
                columns={columns}
                data={filteredData}
                loading={loading}
                actions={[
                    {
                        label: "Tandai Dibaca/Belum",
                        color: "blue",
                        onClick: toggleDibaca,
                    },
                    {
                        label: "Hapus",
                        color: "red",
                        onClick: handleHapus,
                    },
                ]}
            />

        </div>

    );

}
