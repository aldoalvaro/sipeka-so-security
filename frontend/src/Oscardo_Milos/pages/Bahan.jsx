import { MdPersonAdd } from "react-icons/md";

import PageHeader from "../components/common/PageHeader";
import SearchBar from "../components/common/SearchBar";
import Button from "../components/common/Button";
import DataTable from "../components/common/DataTable";
import Modal from "../components/common/Modal";
import ConfirmDelete from "../components/common/ConfirmDelete";
import Input from "../components/common/Input";

import useCrud from "../hooks/useCrud";

import {
    getBahan,
    tambahBahan,
    updateBahan,
    hapusBahan,
} from "../services/bahanService";

export default function Bahan() {

    const emptyForm = {
        nama_bahan: "",
        satuan: "",
        stok: "",
        stok_minimum: "",
        tanggal_kadaluarsa: "",
    };

    const crud = useCrud({
        getAll: getBahan,
        create: tambahBahan,
        update: updateBahan,
        remove: hapusBahan,
        emptyForm,
        mapToForm: (item) => ({
            nama_bahan: item.nama_bahan,
            satuan: item.satuan,
            stok: item.stok,
            stok_minimum: item.stok_minimum,
            tanggal_kadaluarsa: item.tanggal_kadaluarsa,
        }),
    });

    const columns = [
        {
            key: "nama_bahan",
            label: "Nama Bahan",
        },
        {
            key: "satuan",
            label: "Satuan",
        },
        {
            key: "stok",
            label: "Stok",
            render: (row) => `${row.stok} ${row.satuan}`,
        },
        {
            key: "stok_minimum",
            label: "Stok Minimum",
        },
        {
            key: "persentase_stok",
            label: "Persentase Stok",
            render: (row) => {
                const persen = row.persentase_stok ?? 0;
                const rendah = row.stok_rendah;
                return (
                    <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            rendah
                                ? "bg-red-100 text-red-600"
                                : "bg-emerald-100 text-emerald-600"
                        }`}
                    >
                        {persen}%{rendah ? " (Rendah)" : ""}
                    </span>
                );
            },
        },
        {
            key: "tanggal_kadaluarsa",
            label: "Kadaluarsa",
        },
    ];

    return (
        <div className="space-y-6">

            <PageHeader
                title="Data Bahan"
                description="Kelola Bahan Salon Oscardo"
            />

            <div className="flex justify-between items-center">

                <div className="w-96">
                    <SearchBar
                        value={crud.search}
                        onChange={crud.setSearch}
                        placeholder="Cari Bahan..."
                    />
                </div>

                <Button onClick={crud.openTambah}>
                    <MdPersonAdd />
                    Tambah Bahan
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
                title={crud.editMode ? "Edit Bahan" : "Tambah Bahan"}
                onClose={() => crud.setShowModal(false)}
            >
                <form onSubmit={crud.handleSubmit} className="space-y-4">

                    <Input
                        label="Nama Bahan"
                        name="nama_bahan"
                        value={crud.form.nama_bahan}
                        onChange={crud.handleChange}
                        required
                    />

                    <Input
                        label="Satuan"
                        name="satuan"
                        value={crud.form.satuan}
                        onChange={crud.handleChange}
                        placeholder="mis. ml, pcs, gr"
                        required
                    />

                    <Input
                        label="Stok"
                        type="number"
                        step="0.01"
                        min="0"
                        name="stok"
                        value={crud.form.stok}
                        onChange={crud.handleChange}
                        required
                    />

                    <Input
                        label="Stok Minimum"
                        type="number"
                        step="0.01"
                        min="0"
                        name="stok_minimum"
                        value={crud.form.stok_minimum}
                        onChange={crud.handleChange}
                        required
                    />

                    <Input
                        label="Tanggal Kadaluarsa"
                        type="date"
                        name="tanggal_kadaluarsa"
                        value={crud.form.tanggal_kadaluarsa}
                        onChange={crud.handleChange}
                        required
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
