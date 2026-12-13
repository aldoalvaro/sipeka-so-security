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
    getLayanan,
    tambahLayanan,
    updateLayanan,
    hapusLayanan,
} from "../services/layananService";

const formatRupiah = (value) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(value || 0);

export default function Layanan() {

    const emptyForm = {
        nama_layanan: "",
        harga: "",
        poin: "",
    };

    const crud = useCrud({
        getAll: getLayanan,
        create: tambahLayanan,
        update: updateLayanan,
        remove: hapusLayanan,
        emptyForm,
        mapToForm: (item) => ({
            nama_layanan: item.nama_layanan,
            harga: item.harga,
            poin: item.poin,
        }),
    });

    const columns = [
        {
            key: "nama_layanan",
            label: "Nama Layanan",
        },
        {
            key: "harga",
            label: "Harga",
            render: (row) => formatRupiah(row.harga),
        },
        {
            key: "poin",
            label: "Poin Komisi (%)",
            render: (row) => `${row.poin}%`,
        },
    ];

    return (
        <div className="space-y-6">

            <PageHeader
                title="Data Layanan"
                description="Kelola layanan Salon Oscardo"
            />

            <div className="flex justify-between items-center">

                <div className="w-96">
                    <SearchBar
                        value={crud.search}
                        onChange={crud.setSearch}
                        placeholder="Cari layanan..."
                    />
                </div>

                <Button onClick={crud.openTambah}>
                    <MdPersonAdd />
                    Tambah Layanan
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
                title={crud.editMode ? "Edit Layanan" : "Tambah Layanan"}
                onClose={() => crud.setShowModal(false)}
            >
                <form onSubmit={crud.handleSubmit} className="space-y-4">

                    <Input
                        label="Nama Layanan"
                        name="nama_layanan"
                        value={crud.form.nama_layanan}
                        onChange={crud.handleChange}
                        required
                    />

                    <Input
                        label="Harga"
                        type="number"
                        min="0"
                        name="harga"
                        value={crud.form.harga}
                        onChange={crud.handleChange}
                        required
                    />

                    <Input
                        label="Poin Komisi (%)"
                        type="number"
                        min="0"
                        max="100"
                        step="0.01"
                        name="poin"
                        value={crud.form.poin}
                        onChange={crud.handleChange}
                        placeholder="Persentase komisi dari harga, mis. 10 untuk 10%"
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
