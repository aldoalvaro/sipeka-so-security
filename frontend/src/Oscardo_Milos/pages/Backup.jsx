import { useEffect, useState } from "react";

import Button from "../components/common/Button";
import DataTable from "../components/common/DataTable";
import PageHeader from "../components/common/PageHeader";
import SearchBar from "../components/common/SearchBar";
import ConfirmDelete from "../components/common/ConfirmDelete";

import {
    getBackup,
    createBackup,
    downloadBackup,
    hapusBackup,
} from "../services/backupService";

export default function Backup() {

    const [data, setData] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [showDelete, setShowDelete] = useState(false);
    const [selected, setSelected] = useState(null);

    useEffect(() => {

        loadData();

    }, []);

    const loadData = async () => {

        try {

            const response = await getBackup();

            setData(response.data.data);

        } catch (error) {

            console.log(error);

        }

        setLoading(false);

    };

    const handleBackup = async () => {

        try {

            await createBackup();

            alert("Backup berhasil dibuat.");

            loadData();

        } catch (error) {

            console.log(error);
            alert("Gagal membuat backup.");

        }

    };

    const handleDownload = async (row) => {
        try {
            const response = await downloadBackup(row.id);

            // Ambil nama file dari path yang disimpan backend,
            // contoh: "backups/backup_20260707_120000.json"
            const fileName = row.file_path
                ? row.file_path.split("/").pop()
                : `backup_${row.id}.json`;

            const blobUrl = window.URL.createObjectURL(
                new Blob([response.data])
            );

            const link = document.createElement("a");
            link.href = blobUrl;
            link.setAttribute("download", fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(blobUrl);
        } catch (error) {
            console.log(error);
            alert("Gagal mengunduh file backup. Pastikan file masih ada di server.");
        }
    };

    const openDelete = (row) => {
        setSelected(row);
        setShowDelete(true);
    };

    const confirmDelete = async () => {
        try {
            await hapusBackup(selected.id);
            setShowDelete(false);
            loadData();
        } catch (error) {
            console.log(error);
            alert("Gagal menghapus backup.");
        }
    };

    const filteredData = data.filter((item) =>

        JSON.stringify(item)
            .toLowerCase()
            .includes(search.toLowerCase())

    );

    const columns = [

        {
            key: "file_path",
            label: "Nama File",
            render: (row) => row.file_path?.split("/").pop() || "-",
        },

        {
            key: "dibuat_pada",
            label: "Tanggal Backup",
            render: (row) =>
                row.dibuat_pada
                    ? new Date(row.dibuat_pada).toLocaleString("id-ID")
                    : "-",
        },

    ];

    return (

        <div className="space-y-6">

            <PageHeader
                title="Backup Database"
                description="Kelola backup database salon"
            />

            <div className="flex justify-between items-center">

                <div className="w-96">

                    <SearchBar
                        value={search}
                        onChange={setSearch}
                        placeholder="Cari backup..."
                    />

                </div>

                <Button onClick={handleBackup}>
                    Buat Backup
                </Button>

            </div>

            <DataTable
                columns={columns}
                data={filteredData}
                loading={loading}
                actions={[
                    {
                        label: "Download",
                        color: "blue",
                        onClick: handleDownload,
                    },
                    {
                        label: "Hapus",
                        color: "red",
                        onClick: openDelete,
                    },
                ]}
            />

            <ConfirmDelete
                open={showDelete}
                onClose={() => setShowDelete(false)}
                onConfirm={confirmDelete}
            />

        </div>

    );

}
