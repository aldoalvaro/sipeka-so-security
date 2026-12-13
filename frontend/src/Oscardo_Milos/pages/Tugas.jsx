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
    getTugas,
    tambahTugas,
    updateTugas,
    hapusTugas,
} from "../services/tugasService";
import { getKaryawan } from "../services/karyawanService";

const JENIS_TUGAS_OPTIONS = [
    { value: "piket", label: "Piket" },
    { value: "pelayanan", label: "Pelayanan" },
];

const STATUS_OPTIONS = [
    { value: "belum", label: "Belum" },
    { value: "dikerjakan", label: "Dikerjakan" },
    { value: "selesai", label: "Selesai" },
];

export default function Tugas() {

    const emptyForm = {
        user_id: "",
        jenis_tugas: "",
        deskripsi: "",
        status: "",
        tanggal: "",
    };

    const crud = useCrud({
        getAll: getTugas,
        create: tambahTugas,
        update: updateTugas,
        remove: hapusTugas,
        emptyForm,
        mapToForm: (item) => ({
            user_id: item.user_id,
            jenis_tugas: item.jenis_tugas,
            deskripsi: item.deskripsi,
            status: item.status,
            tanggal: item.tanggal,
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
            key: "user_id",
            label: "Karyawan",
            render: (row) => row.karyawan?.name || "-",
        },
        {
            key: "jenis_tugas",
            label: "Jenis Tugas",
            render: (row) =>
                JENIS_TUGAS_OPTIONS.find((opt) => opt.value === row.jenis_tugas)
                    ?.label || row.jenis_tugas,
        },
        {
            key: "deskripsi",
            label: "Deskripsi",
        },
        {
            key: "status",
            label: "Status",
            render: (row) =>
                STATUS_OPTIONS.find((opt) => opt.value === row.status)?.label ||
                row.status,
        },
        {
            key: "tanggal",
            label: "Tanggal",
        },
    ];

    return (
        <div className="space-y-6">

            <PageHeader
                title="Data Tugas"
                description="Kelola Tugas Salon Oscardo"
            />

            <div className="flex justify-between items-center">

                <div className="w-96">
                    <SearchBar
                        value={crud.search}
                        onChange={crud.setSearch}
                        placeholder="Cari Tugas..."
                    />
                </div>

                <Button onClick={crud.openTambah}>
                    <MdPersonAdd />
                    Tambah Tugas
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
                title={crud.editMode ? "Edit Tugas" : "Tambah Tugas"}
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
                        label="Jenis Tugas"
                        name="jenis_tugas"
                        value={crud.form.jenis_tugas}
                        onChange={crud.handleChange}
                        options={JENIS_TUGAS_OPTIONS}
                    />

                    <Input
                        label="Deskripsi"
                        name="deskripsi"
                        value={crud.form.deskripsi}
                        onChange={crud.handleChange}
                        required
                    />

                    <Select
                        label="Status"
                        name="status"
                        value={crud.form.status}
                        onChange={crud.handleChange}
                        options={STATUS_OPTIONS}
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
