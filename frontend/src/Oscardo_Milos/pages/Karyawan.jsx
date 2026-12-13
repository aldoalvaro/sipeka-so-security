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

import useCrud from "../hooks/useCrud";

import {
    getKaryawan,
    tambahKaryawan,
    updateKaryawan,
    hapusKaryawan,
} from "../services/karyawanService";
export default function Karyawan() {

    const emptyForm = {
        name: "",
        username: "",
        email: "",
        password: "",
        role: "karyawan",
        status: "senggang",
    };

    const crud = useCrud({

        getAll: getKaryawan,

        create: tambahKaryawan,

        update: updateKaryawan,

        remove: hapusKaryawan,

        emptyForm,

        mapToForm: (item) => ({

            name: item.name,

            username: item.username,

            email: item.email,

            password: "",

            role: item.role,

            status: item.status,

        }),
        
    });
        const columns = [

        {
            key: "name",
            label: "Nama",
        },

        {
            key: "username",
            label: "Username",
        },

        {
            key: "email",
            label: "Email",
        },

        {
            key: "role",
            label: "Role",
        },

        {
            key: "status",
            label: "Status",
        },

    ];
        return (

        <div className="space-y-6">

            <PageHeader
                title="Data Karyawan"
                description="Kelola data karyawan Salon Oscardo"
            />

            <div className="flex justify-between items-center">

                <div className="w-96">

                    <SearchBar
                        value={crud.search}
                        onChange={crud.setSearch}
                        placeholder="Cari karyawan..."
                    />

                </div>

                <Button
                    onClick={crud.openTambah}
                >

                    <MdPersonAdd />

                    Tambah Karyawan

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
    title={crud.editMode ? "Edit Karyawan" : "Tambah Karyawan"}
    onClose={() => crud.setShowModal(false)}
>

    <form
        onSubmit={crud.handleSubmit}
        className="space-y-4"
    >

        <Input
            label="Nama"
            name="name"
            value={crud.form.name}
            onChange={crud.handleChange}
            required
        />

        <Input
            label="Username"
            name="username"
            value={crud.form.username}
            onChange={crud.handleChange}
            required
        />

        <Input
            label="Email"
            type="email"
            name="email"
            value={crud.form.email}
            onChange={crud.handleChange}
            required
        />

        {!crud.editMode && (

            <Input
                label="Password"
                type="password"
                name="password"
                value={crud.form.password}
                onChange={crud.handleChange}
                required
            />

        )}

        <Select
            label="Role"
            name="role"
            value={crud.form.role}
            onChange={crud.handleChange}
            options={[
                {
                    value: "manager",
                    label: "Manager",
                },
                {
                    value: "karyawan",
                    label: "Karyawan",
                },
            ]}
        />

        <Select
            label="Status"
            name="status"
            value={crud.form.status}
            onChange={crud.handleChange}
            options={[
                {
                    value: "senggang",
                    label: "Senggang",
                },
                {
                    value: "bekerja",
                    label: "Bekerja",
                },
                {
                    value: "cuti",
                    label: "Cuti",
                },
                {
                    value: "izin",
                    label: "Izin",
                },
            ]}
        />

        <div className="flex justify-end gap-3">

            <Button
                color="gray"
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