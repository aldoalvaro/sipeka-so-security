import { useEffect, useState } from "react";

export default function useCrud({
    getAll,
    create,
    update,
    remove,
    emptyForm,
    mapToForm = (item) => item,
}) {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [showDelete, setShowDelete] = useState(false);

    const [selected, setSelected] = useState(null);
    const [editMode, setEditMode] = useState(false);

    const [form, setForm] = useState(emptyForm);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);

        try {
            const response = await getAll();
            setData(response.data.data);
        } catch (error) {
            console.log(error);
            alert("Gagal mengambil data.");
        }

        setLoading(false);
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const resetForm = () => {
        setForm(emptyForm);
        setSelected(null);
        setEditMode(false);
    };

    const openTambah = () => {
        resetForm();
        setShowModal(true);
    };

    const openEdit = (item) => {
        setSelected(item);
        setEditMode(true);
        setForm(mapToForm(item));
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editMode) {
                await update(selected.id, form);
                alert("Data berhasil diperbarui.");
            } else {
                await create(form);
                alert("Data berhasil ditambahkan.");
            }

            setShowModal(false);
            resetForm();
            loadData();

        } catch (error) {
            console.log(error);

            if (error.response?.data?.message) {
                alert(error.response.data.message);
            } else {
                alert("Terjadi kesalahan.");
            }
        }
    };

    const openDelete = (item) => {
        setSelected(item);
        setShowDelete(true);
    };

    const confirmDelete = async () => {
        try {
            await remove(selected.id);

            setShowDelete(false);

            loadData();

        } catch (error) {
            console.log(error);
            alert("Gagal menghapus data.");
        }
    };

    const filteredData = data.filter((item) =>
        JSON.stringify(item)
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return {
        data,
        filteredData,

        loading,

        search,
        setSearch,

        showModal,
        setShowModal,

        showDelete,
        setShowDelete,

        selected,

        editMode,

        form,

        handleChange,

        handleSubmit,

        openTambah,

        openEdit,

        openDelete,

        confirmDelete,

        loadData,

        resetForm,
    };
}