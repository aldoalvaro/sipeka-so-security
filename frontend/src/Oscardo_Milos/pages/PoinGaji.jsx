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
    getPoinGaji,
    tambahPoinGaji,
    updatePoinGaji,
    hapusPoinGaji,
} from "../services/poinGajiService";
import { getKaryawan } from "../services/karyawanService";
import { getTransaksi } from "../services/transaksiService";

export default function PoinGaji() {

    const emptyForm = {
        user_id: "",
        transaksi_id: "",
        jumlah_poin: "",
        keterangan: "",
        tanggal: "",
    };

    const crud = useCrud({
        getAll: getPoinGaji,
        create: tambahPoinGaji,
        update: updatePoinGaji,
        remove: hapusPoinGaji,
        emptyForm,
        mapToForm: (item) => ({
            user_id: item.user_id,
            transaksi_id: item.transaksi_id ?? "",
            jumlah_poin: item.jumlah_poin,
            keterangan: item.keterangan,
            tanggal: item.tanggal,
        }),
    });

    const [karyawanList, setKaryawanList] = useState([]);
    const [transaksiList, setTransaksiList] = useState([]);

    useEffect(() => {
        loadDropdown();
    }, []);

    const loadDropdown = async () => {
        try {
            const [karyawan, transaksi] = await Promise.all([
                getKaryawan(),
                getTransaksi(),
            ]);
            setKaryawanList(karyawan.data.data);
            setTransaksiList(transaksi.data.data);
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
            key: "user_id",
            label: "Karyawan",
            render: (row) => row.karyawan?.name || "-",
        },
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
            key: "jumlah_poin",
            label: "Poin",
        },
        {
            key: "keterangan",
            label: "Keterangan",
        },
        {
            key: "tanggal",
            label: "Tanggal",
        },
    ];

    return (
        <div className="space-y-6">

            <PageHeader
                title="Data Poin"
                description="Kelola Poin Salon Oscardo"
            />

            <div className="flex justify-between items-center">

                <div className="w-96">
                    <SearchBar
                        value={crud.search}
                        onChange={crud.setSearch}
                        placeholder="Cari Poin..."
                    />
                </div>

                <Button onClick={crud.openTambah}>
                    <MdPersonAdd />
                    Tambah Poin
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
                title={crud.editMode ? "Edit Poin" : "Tambah Poin"}
                onClose={() => crud.setShowModal(false)}
            >
                <form onSubmit={crud.handleSubmit} className="space-y-4">

                    <Select
                        label="Karyawan"
                        name="user_id"
                        value={crud.form.user_id}
                        onChange={crud.handleChange}
                        options={karyawanList.map((item) => ({
                            value: item.id,
                            label: item.name,
                        }))}
                    />

                    <Select
                        label="Transaksi (opsional)"
                        name="transaksi_id"
                        value={crud.form.transaksi_id}
                        onChange={crud.handleChange}
                        options={[
                            { value: "", label: "- Tanpa Transaksi -" },
                            ...transaksiList.map((item) => ({
                                value: item.id,
                                label: labelTransaksi(item),
                            })),
                        ]}
                    />

                    <Input
                        label="Jumlah Poin"
                        type="number"
                        name="jumlah_poin"
                        value={crud.form.jumlah_poin}
                        onChange={crud.handleChange}
                        required
                    />

                    <Input
                        label="Keterangan"
                        name="keterangan"
                        value={crud.form.keterangan}
                        onChange={crud.handleChange}
                    />

                    <Input
                        label="Tanggal"
                        type="date"
                        name="tanggal"
                        value={crud.form.tanggal}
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
