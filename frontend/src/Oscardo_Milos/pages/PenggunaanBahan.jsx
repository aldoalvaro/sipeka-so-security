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
    getPenggunaanBahan,
    tambahPenggunaanBahan,
    updatePenggunaanBahan,
    hapusPenggunaanBahan,
} from "../services/penggunaanBahanService";
import { getTransaksi } from "../services/transaksiService";
import { getBahan } from "../services/bahanService";

export default function PenggunaanBahan() {

    const emptyForm = {
        transaksi_id: "",
        bahan_id: "",
        jumlah_digunakan: "",
    };

    const crud = useCrud({
        getAll: getPenggunaanBahan,
        create: tambahPenggunaanBahan,
        update: updatePenggunaanBahan,
        remove: hapusPenggunaanBahan,
        emptyForm,
        mapToForm: (item) => ({
            transaksi_id: item.transaksi_id,
            bahan_id: item.bahan_id,
            jumlah_digunakan: item.jumlah_digunakan,
        }),
    });

    const [transaksiList, setTransaksiList] = useState([]);
    const [bahanList, setBahanList] = useState([]);

    useEffect(() => {
        loadDropdown();
    }, []);

    const loadDropdown = async () => {
        try {
            const [transaksi, bahan] = await Promise.all([
                getTransaksi(),
                getBahan(),
            ]);
            setTransaksiList(transaksi.data.data);
            setBahanList(bahan.data.data);
        } catch (error) {
            console.log(error);
            alert("Gagal mengambil data dropdown.");
        }
    };

    const labelTransaksi = (item) =>
        `#${item.id} - ${item.nama_pelanggan || "-"} (${
            item.layanan?.nama_layanan || "-"
        })`;

    const columns = [
        {
            key: "transaksi_id",
            label: "Transaksi",
            render: (row) =>
                row.transaksi
                    ? `${row.transaksi.nama_pelanggan || "-"} (${
                          row.transaksi.layanan?.nama_layanan || "-"
                      })`
                    : "-",
        },
        {
            key: "bahan_id",
            label: "Bahan",
            render: (row) => row.bahan?.nama_bahan || "-",
        },
        {
            key: "jumlah_digunakan",
            label: "Jumlah Digunakan",
            render: (row) =>
                `${row.jumlah_digunakan} ${row.bahan?.satuan || ""}`,
        },
    ];

    return (
        <div className="space-y-6">

            <PageHeader
                title="Riwayat Penggunaan Bahan"
                description="Data penggunaan bahan pada setiap transaksi"
            />

            <div className="flex justify-between items-center">

                <div className="w-96">
                    <SearchBar
                        value={crud.search}
                        onChange={crud.setSearch}
                        placeholder="Cari..."
                    />
                </div>

                <Button onClick={crud.openTambah}>
                    <MdPersonAdd />
                    Tambah Penggunaan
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
                title={crud.editMode ? "Edit Penggunaan Bahan" : "Tambah Penggunaan Bahan"}
                onClose={() => crud.setShowModal(false)}
            >
                <form onSubmit={crud.handleSubmit} className="space-y-4">

                    <Select
                        label="Transaksi"
                        name="transaksi_id"
                        value={crud.form.transaksi_id}
                        onChange={crud.handleChange}
                        options={transaksiList.map((item) => ({
                            value: item.id,
                            label: labelTransaksi(item),
                        }))}
                    />

                    <Select
                        label="Bahan"
                        name="bahan_id"
                        value={crud.form.bahan_id}
                        onChange={crud.handleChange}
                        options={bahanList.map((item) => ({
                            value: item.id,
                            label: `${item.nama_bahan} (stok: ${item.stok} ${item.satuan})`,
                        }))}
                    />

                    <Input
                        label="Jumlah Digunakan"
                        type="number"
                        step="0.01"
                        min="0.01"
                        name="jumlah_digunakan"
                        value={crud.form.jumlah_digunakan}
                        onChange={crud.handleChange}
                        required
                    />

                    <p className="text-xs text-slate-500">
                        Stok bahan akan otomatis berkurang sesuai jumlah yang digunakan.
                        Jika stok tidak mencukupi, permintaan akan ditolak oleh sistem.
                    </p>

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
