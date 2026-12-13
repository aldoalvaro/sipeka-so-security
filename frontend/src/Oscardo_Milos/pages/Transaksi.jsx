import { MdPersonAdd } from "react-icons/md";

import PageHeader from "../components/common/PageHeader";
import SearchBar from "../components/common/SearchBar";
import Button from "../components/common/Button";
import DataTable from "../components/common/DataTable";
import Modal from "../components/common/Modal";
import ConfirmDelete from "../components/common/ConfirmDelete";
import Input from "../components/common/Input";
import Select from "../components/common/Select";
import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";
import { useEffect, useState } from "react";
import { getKaryawan } from "../services/karyawanService";
import { getLayanan } from "../services/layananService";

import useCrud from "../hooks/useCrud";

import {
    getTransaksi,
    tambahTransaksi,
    updateTransaksi,
    hapusTransaksi,
} from "../services/transaksiService";
export default function Transaksi() {

    const emptyForm = {

    user_id: "",

    layanan_id: "",

    nama_pelanggan: "",

    total_harga: "",

    tanggal: "",

};

    const crud = useCrud({

    getAll: getTransaksi,

    create: tambahTransaksi,

    update: updateTransaksi,

    remove: hapusTransaksi,

    emptyForm,

    mapToForm: (item) => ({

        user_id: item.user_id,

        layanan_id: item.layanan_id,

        nama_pelanggan: item.nama_pelanggan,

        total_harga: item.total_harga,

        tanggal: item.tanggal,

    }),

});
const [karyawanList, setKaryawanList] = useState([]);

const [layananList, setLayananList] = useState([]);
useEffect(() => {

    loadDropdown();

}, []);
const loadDropdown = async () => {

    try {

        const [karyawan, layanan] = await Promise.all([

            getKaryawan(),

            getLayanan(),

        ]);

        setKaryawanList(karyawan.data.data);

        setLayananList(layanan.data.data);

    } catch (error) {

        console.log(error);

        alert("Gagal mengambil data dropdown.");

    }

};
        const columns = [

    {
        key: "user_id",
        label: "Karyawan",
        render: (row) => row.karyawan?.name || "-",
    },

    {
        key: "layanan_id",
        label: "Layanan",
        render: (row) => row.layanan?.nama_layanan || "-",
    },

    {
        key: "nama_pelanggan",
        label: "Pelanggan",
    },

    {
        key: "total_harga",
        label: "Total",
        render: (row) =>
            new Intl.NumberFormat("id-ID", {
                style: "currency",
                currency: "IDR",
                minimumFractionDigits: 0,
            }).format(row.total_harga || 0),
    },

    {
        key: "tanggal",
        label: "Tanggal",
    },

];
        return (

        <div className="space-y-6">

            <PageHeader
                title="Data Transaksi"

    description="Kelola Transaksi Salon Oscardo"
            />

            <div className="flex justify-between items-center">

                <div className="w-96">

                    <SearchBar
                        value={crud.search}
                        onChange={crud.setSearch}
                        placeholder="Cari Transaksi..."
                    />

                </div>

                <Button
                    onClick={crud.openTambah}
                >

                    <MdPersonAdd />

                    Tambah Transaksi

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
    title={crud.editMode ? "Edit Transaksi" : "Tambah Transaksi"}
    onClose={() => crud.setShowModal(false)}
>

    <form
        onSubmit={crud.handleSubmit}
        className="space-y-4"
    >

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
            label="Layanan"
            name="layanan_id"
            value={crud.form.layanan_id}
            onChange={crud.handleChange}
            options={layananList.map((item) => ({
                value: item.id,
                label: item.nama_layanan,
            }))}
        />

        <Input
            label="Nama Pelanggan"
            name="nama_pelanggan"
            value={crud.form.nama_pelanggan}
            onChange={crud.handleChange}
            required
        />

        <Input
            label="Total Harga"
            type="number"
            name="total_harga"
            value={crud.form.total_harga}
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