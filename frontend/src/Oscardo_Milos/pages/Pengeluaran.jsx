import { useEffect, useState } from "react";
import { MdPersonAdd } from "react-icons/md";

import PageHeader from "../components/common/PageHeader";
import SearchBar from "../components/common/SearchBar";
import Button from "../components/common/Button";
import DataTable from "../components/common/DataTable";
import Modal from "../components/common/Modal";
import ConfirmDelete from "../components/common/ConfirmDelete";
import Input from "../components/common/Input";
import Select from "../components/common/Select";

import useCrud from "../hooks/useCrud";

import {
    getPengeluaran,
    tambahPengeluaran,
    updatePengeluaran,
    hapusPengeluaran,
} from "../services/pengeluaranService";
import { getKaryawan } from "../services/karyawanService";

const KATEGORI_OPTIONS = [
    { value: "listrik", label: "Listrik" },
    { value: "air", label: "Air" },
    { value: "bahan", label: "Bahan" },
    { value: "maintenance", label: "Maintenance" },
    { value: "lainnya", label: "Lainnya" },
];

export default function Pengeluaran() {

    const emptyForm = {
        kategori: "",
        deskripsi: "",
        jumlah: "",
        tanggal: "",
        dicatat_oleh: "",
    };

    const crud = useCrud({
        getAll: getPengeluaran,
        create: tambahPengeluaran,
        update: updatePengeluaran,
        remove: hapusPengeluaran,
        emptyForm,
        mapToForm: (item) => ({
            kategori: item.kategori,
            deskripsi: item.deskripsi,
            jumlah: item.jumlah,
            tanggal: item.tanggal,
            dicatat_oleh: item.dicatat_oleh,
        }),
    });

    const [karyawanList, setKaryawanList] = useState([]);

    useEffect(() => {
        loadDropdown();
    }, []);

    const loadDropdown = async () => {
        try {
            const karyawan = await getKaryawan();
            setKaryawanList(karyawan.data.data);
        } catch (error) {
            console.log(error);
            alert("Gagal mengambil data dropdown.");
        }
    };

    const columns = [
        {
            key: "kategori",
            label: "Kategori",
            render: (row) =>
                KATEGORI_OPTIONS.find((opt) => opt.value === row.kategori)?.label ||
                row.kategori,
        },
        {
            key: "deskripsi",
            label: "Deskripsi",
        },
        {
            key: "jumlah",
            label: "Jumlah",
            render: (row) =>
                new Intl.NumberFormat("id-ID", {
                    style: "currency",
                    currency: "IDR",
                    minimumFractionDigits: 0,
                }).format(row.jumlah || 0),
        },
        {
            key: "tanggal",
            label: "Tanggal",
        },
        {
            key: "dicatat_oleh",
            label: "Dicatat Oleh",
            render: (row) => row.pencatat?.name || "-",
        },
    ];

    return (
        <div className="space-y-6">

            <PageHeader
                title="Data Pengeluaran"
                description="Kelola Pengeluaran Salon Oscardo"
            />

            <div className="flex justify-between items-center">

                <div className="w-96">
                    <SearchBar
                        value={crud.search}
                        onChange={crud.setSearch}
                        placeholder="Cari Pengeluaran..."
                    />
                </div>

                <Button onClick={crud.openTambah}>
                    <MdPersonAdd />
                    Tambah Pengeluaran
                </Button>

            </div>

            <DataTable
                columns={columns}
                data={crud.filteredData}
                loading={crud.loading}
                actions={[
                    {
                        label: "Edit",
                        color: "blue",
                        onClick: crud.openEdit,
                    },
                    {
                        label: "Hapus",
                        color: "red",
                        onClick: crud.openDelete,
                    },
                ]}
            />

            <Modal
                open={crud.showModal}
                title={crud.editMode ? "Edit Pengeluaran" : "Tambah Pengeluaran"}
                onClose={() => crud.setShowModal(false)}
            >
                <form onSubmit={crud.handleSubmit} className="space-y-4">

                    <Select
                        label="Kategori"
                        name="kategori"
                        value={crud.form.kategori}
                        onChange={crud.handleChange}
                        options={KATEGORI_OPTIONS}
                    />

                    <Input
                        label="Deskripsi"
                        name="deskripsi"
                        value={crud.form.deskripsi}
                        onChange={crud.handleChange}
                        required
                    />

                    <Input
                        label="Jumlah"
                        type="number"
                        name="jumlah"
                        value={crud.form.jumlah}
                        onChange={crud.handleChange}
                        required
                    />

                    <Input
                        label="Tanggal"
                        type="date"
                        name="tanggal"
                        value={crud.form.tanggal}
                        onChange={crud.handleChange}
                        required
                    />

                    <Select
                        label="Dicatat Oleh"
                        name="dicatat_oleh"
                        value={crud.form.dicatat_oleh}
                        onChange={crud.handleChange}
                        options={karyawanList.map((item) => ({
                            value: item.id,
                            label: item.name,
                        }))}
                    />

                    <div className="flex justify-end gap-3">

                        <Button
                            color="gray"
                            type="button"
                            onClick={() => crud.setShowModal(false)}
                        >
                            Batal
                        </Button>

                        <Button type="submit">
                            {crud.editMode ? "Update" : "Simpan"}
                        </Button>

                    </div>

                </form>
            </Modal>

            <ConfirmDelete
                open={crud.showDelete}
                onClose={() => crud.setShowDelete(false)}
                onConfirm={crud.confirmDelete}
            />

        </div>
    );
}
