import { useEffect, useState } from "react";

import DataTable from "../components/common/DataTable";
import PageHeader from "../components/common/PageHeader";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

import {
    laporanPemasukan,
    laporanPengeluaran,
    laporanStok,
} from "../services/laporanService";

const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(angka || 0);

function SummaryCard({ label, value, color = "emerald" }) {
    const colorMap = {
        emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
        red: "bg-red-50 text-red-700 border-red-200",
        slate: "bg-slate-50 text-slate-700 border-slate-200",
    };

    return (
        <div className={`border rounded-xl p-4 ${colorMap[color]}`}>
            <p className="text-sm font-medium opacity-80">{label}</p>
            <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
    );
}

export default function Laporan() {

    const [pemasukan, setPemasukan] = useState([]);
    const [pengeluaran, setPengeluaran] = useState([]);
    const [stok, setStok] = useState([]);

    const [ringkasan, setRingkasan] = useState({
        total_pemasukan: 0,
        jumlah_transaksi: 0,
        total_pengeluaran: 0,
        jumlah_data: 0,
        total_bahan: 0,
        stok_rendah: 0,
    });

    const [loading, setLoading] = useState(true);

    const [filter, setFilter] = useState({
        tanggal_awal: "",
        tanggal_akhir: "",
    });

    useEffect(() => {
        loadData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const loadData = async () => {
        setLoading(true);

        try {
            const params = {};
            if (filter.tanggal_awal) params.tanggal_awal = filter.tanggal_awal;
            if (filter.tanggal_akhir) params.tanggal_akhir = filter.tanggal_akhir;

            const [masuk, keluar, stokRes] = await Promise.all([
                laporanPemasukan(params),
                laporanPengeluaran(params),
                laporanStok(),
            ]);

            setPemasukan(masuk.data.data);
            setPengeluaran(keluar.data.data);
            setStok(stokRes.data.data);

            setRingkasan({
                total_pemasukan: masuk.data.total_pemasukan,
                jumlah_transaksi: masuk.data.jumlah_transaksi,
                total_pengeluaran: keluar.data.total_pengeluaran,
                jumlah_data: keluar.data.jumlah_data,
                total_bahan: stokRes.data.total_bahan,
                stok_rendah: stokRes.data.stok_rendah,
            });
        } catch (error) {
            console.log(error);
            alert("Gagal mengambil data laporan.");
        }

        setLoading(false);
    };

    const handleFilterChange = (e) => {
        setFilter({
            ...filter,
            [e.target.name]: e.target.value,
        });
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        loadData();
    };

    return (

        <div className="space-y-8">

            <PageHeader
                title="Laporan"
                description="Laporan pemasukan, pengeluaran, dan stok bahan"
            />

            <form
                onSubmit={handleFilterSubmit}
                className="flex flex-wrap items-end gap-4 bg-white p-4 rounded-xl shadow-sm"
            >
                <Input
                    label="Dari Tanggal"
                    type="date"
                    name="tanggal_awal"
                    value={filter.tanggal_awal}
                    onChange={handleFilterChange}
                />

                <Input
                    label="Sampai Tanggal"
                    type="date"
                    name="tanggal_akhir"
                    value={filter.tanggal_akhir}
                    onChange={handleFilterChange}
                />

                <Button type="submit">Terapkan Filter</Button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <SummaryCard
                    label={`Total Pemasukan (${ringkasan.jumlah_transaksi} transaksi)`}
                    value={formatRupiah(ringkasan.total_pemasukan)}
                    color="emerald"
                />
                <SummaryCard
                    label={`Total Pengeluaran (${ringkasan.jumlah_data} data)`}
                    value={formatRupiah(ringkasan.total_pengeluaran)}
                    color="red"
                />
                <SummaryCard
                    label={`Stok Rendah (dari ${ringkasan.total_bahan} bahan)`}
                    value={ringkasan.stok_rendah}
                    color="slate"
                />
            </div>

            <div>

                <h2 className="text-xl font-semibold mb-4">
                    Laporan Pemasukan
                </h2>

                <DataTable
                    loading={loading}
                    columns={[
                        {
                            key: "tanggal",
                            label: "Tanggal",
                        },
                        {
                            key: "nama_pelanggan",
                            label: "Pelanggan",
                        },
                        {
                            key: "karyawan",
                            label: "Karyawan",
                            render: (row) => row.karyawan?.name || "-",
                        },
                        {
                            key: "layanan",
                            label: "Layanan",
                            render: (row) => row.layanan?.nama_layanan || "-",
                        },
                        {
                            key: "total_harga",
                            label: "Total",
                            render: (row) => formatRupiah(row.total_harga),
                        },
                    ]}
                    data={pemasukan}
                />

            </div>

            <div>

                <h2 className="text-xl font-semibold mb-4">
                    Laporan Pengeluaran
                </h2>

                <DataTable
                    loading={loading}
                    columns={[
                        {
                            key: "tanggal",
                            label: "Tanggal",
                        },
                        {
                            key: "kategori",
                            label: "Kategori",
                        },
                        {
                            key: "deskripsi",
                            label: "Deskripsi",
                        },
                        {
                            key: "dicatat_oleh",
                            label: "Dicatat Oleh",
                            render: (row) => row.pencatat?.name || "-",
                        },
                        {
                            key: "jumlah",
                            label: "Jumlah",
                            render: (row) => formatRupiah(row.jumlah),
                        },
                    ]}
                    data={pengeluaran}
                />

            </div>

            <div>

                <h2 className="text-xl font-semibold mb-4">
                    Laporan Stok Bahan
                </h2>

                <DataTable
                    loading={loading}
                    columns={[
                        {
                            key: "nama_bahan",
                            label: "Nama Bahan",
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
                            label: "Persentase",
                            render: (row) => (
                                <span
                                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                        row.stok_rendah
                                            ? "bg-red-100 text-red-600"
                                            : "bg-emerald-100 text-emerald-600"
                                    }`}
                                >
                                    {row.persentase_stok}%
                                    {row.stok_rendah ? " (Rendah)" : ""}
                                </span>
                            ),
                        },
                    ]}
                    data={stok}
                />

            </div>

        </div>

    );

}
