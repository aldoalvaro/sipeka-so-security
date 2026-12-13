import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Loader from '../components/common/Loader';
import {
  MdPeople,
  MdBusiness,
  MdAttachMoney,
  MdTrendingDown,
  MdWarningAmber,
} from 'react-icons/md';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

import { getDashboardSummary } from '../services/dashboardService';
import { getTugas } from '../services/tugasService';
import { laporanPemasukan, laporanPengeluaran } from '../services/laporanService';

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value || 0);

const formatTanggal = (tanggal) => {
  if (!tanggal) return '-';
  const d = new Date(tanggal);
  if (Number.isNaN(d.getTime())) return tanggal;
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};

// Membangun 6 bulan terakhir (termasuk bulan ini) sebagai key "YYYY-M" + label singkat
function buildLastSixMonths() {
  const now = new Date();
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({
      key: `${d.getFullYear()}-${d.getMonth()}`,
      name: BULAN[d.getMonth()],
    });
  }
  return months;
}

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [tugasList, setTugasList] = useState([]);
  const [pemasukanList, setPemasukanList] = useState([]);
  const [pengeluaranList, setPengeluaranList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    setLoading(true);
    setErrorMsg('');

    try {
      const [dashboardRes, tugasRes, pemasukanRes, pengeluaranRes] = await Promise.all([
        getDashboardSummary(),
        getTugas(),
        laporanPemasukan(),
        laporanPengeluaran(),
      ]);

      setSummary(dashboardRes.data.data);
      setTugasList(tugasRes.data.data || []);
      setPemasukanList(pemasukanRes.data.data || []);
      setPengeluaranList(pengeluaranRes.data.data || []);
    } catch (error) {
      console.log(error);
      setErrorMsg('Gagal mengambil data dashboard. Pastikan Anda sudah login dan backend berjalan.');
    }

    setLoading(false);
  };

  // Grafik tren 6 bulan terakhir (pemasukan vs pengeluaran), diagregasi di sisi frontend
  const chartData = useMemo(() => {
    const months = buildLastSixMonths();

    const sumByMonth = (list, dateField, amountField) => {
      const map = {};
      list.forEach((item) => {
        const d = new Date(item[dateField]);
        if (Number.isNaN(d.getTime())) return;
        const key = `${d.getFullYear()}-${d.getMonth()}`;
        map[key] = (map[key] || 0) + Number(item[amountField] || 0);
      });
      return map;
    };

    const pemasukanMap = sumByMonth(pemasukanList, 'tanggal', 'total_harga');
    const pengeluaranMap = sumByMonth(pengeluaranList, 'tanggal', 'jumlah');

    return months.map((m) => ({
      name: m.name,
      pemasukan: pemasukanMap[m.key] || 0,
      pengeluaran: pengeluaranMap[m.key] || 0,
    }));
  }, [pemasukanList, pengeluaranList]);

  // Tugas yang belum selesai, diurutkan berdasarkan tanggal terdekat
  const tugasMendatang = useMemo(() => {
    return [...tugasList]
      .filter((t) => !String(t.status || '').toLowerCase().includes('selesai'))
      .sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal))
      .slice(0, 4);
  }, [tugasList]);

  const transaksiTerbaru = summary?.transaksi_terbaru || [];
  const stok = summary?.stok || { total_bahan: 0, stok_rendah: 0, daftar_stok_rendah: [] };
  const laba = summary?.laba_bulan_ini ?? 0;

  if (loading) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Dashboard"
          description="Selamat Datang di Dashboard Laporan Operasional Salon Oscardo"
        />
        <Loader />
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Dashboard"
          description="Selamat Datang di Dashboard Laporan Operasional Salon Oscardo"
        />
        <div className="bg-white p-8 rounded-xl border border-red-200 shadow-sm text-center">
          <p className="text-red-500 font-medium">{errorMsg}</p>
          <button
            onClick={loadDashboard}
            className="mt-4 px-4 py-2 rounded-lg bg-[#10b981] text-white font-medium hover:bg-emerald-600 transition"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <PageHeader
        title="Dashboard"
        description="Selamat Datang di Dashboard Laporan Operasional Salon Oscardo"
      />

      {stok.stok_rendah > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
          <MdWarningAmber className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="font-semibold text-amber-800 text-sm">
              {stok.stok_rendah} bahan memiliki stok rendah
            </h3>
            <p className="text-amber-700 text-sm mt-1">
              {stok.daftar_stok_rendah
                .slice(0, 4)
                .map((b) => b.nama_bahan)
                .join(', ')}
              {stok.daftar_stok_rendah.length > 4 && ', ...'}
            </p>
          </div>
          <Link
            to="/bahan"
            className="text-sm font-medium text-amber-700 hover:text-amber-900 whitespace-nowrap"
          >
            Lihat Stok →
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard
          title="Total Karyawan"
          value={summary?.karyawan?.total ?? 0}
          percentage={`${summary?.karyawan?.aktif ?? 0} aktif`}
          icon={<MdPeople className="w-6 h-6 text-slate-400" />}
        />
        <StatCard
          title="Transaksi Bulan Ini"
          value={summary?.transaksi_bulan_ini ?? 0}
          percentage="Bulan berjalan"
          icon={<MdBusiness className="w-6 h-6 text-slate-400" />}
        />
        <StatCard
          title="Pemasukan Bulan Ini"
          value={formatRupiah(summary?.pemasukan_bulan_ini)}
          percentage="Bulan berjalan"
          icon={<MdAttachMoney className="w-6 h-6 text-slate-400" />}
        />
        <StatCard
          title="Laba Bulan Ini"
          value={formatRupiah(laba)}
          percentage={laba >= 0 ? 'Surplus' : 'Defisit'}
          percentageColor={laba >= 0 ? 'text-[#10b981]' : 'text-red-500'}
          icon={
            laba >= 0 ? (
              <MdAttachMoney className="w-6 h-6 text-slate-400" />
            ) : (
              <MdTrendingDown className="w-6 h-6 text-slate-400" />
            )
          }
        />
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-lg font-semibold mb-6 text-slate-800">Tren Pemasukan vs Pengeluaran (6 Bulan Terakhir)</h2>
        <div className="h-75 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPemasukan" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorPengeluaran" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
                width={60}
                tickFormatter={(value) => `Rp ${value / 1000000} Jt`}
              />
              <Tooltip formatter={(value) => formatRupiah(value)} />
              <Area
                type="monotone"
                dataKey="pemasukan"
                name="Pemasukan"
                stroke="#10b981"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorPemasukan)"
              />
              <Area
                type="monotone"
                dataKey="pengeluaran"
                name="Pengeluaran"
                stroke="#f43f5e"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorPengeluaran)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold mb-6 text-slate-800">Aktivitas Terbaru</h2>
          {transaksiTerbaru.length === 0 ? (
            <p className="text-slate-500 text-sm">Belum ada transaksi tercatat.</p>
          ) : (
            <div className="space-y-6">
              {transaksiTerbaru.map((trx, index) => (
                <ActivityItem
                  key={trx.id}
                  title={`Transaksi - ${trx.nama_pelanggan || 'Pelanggan'}`}
                  desc={`${formatRupiah(trx.total_harga)}, ${trx.layanan?.nama_layanan || 'Layanan'} oleh ${trx.karyawan?.name || '-'}`}
                  time={formatTanggal(trx.tanggal)}
                  isLast={index === transaksiTerbaru.length - 1}
                />
              ))}
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold mb-6 text-slate-800">Tugas Mendatang</h2>
          {tugasMendatang.length === 0 ? (
            <p className="text-slate-500 text-sm">Tidak ada tugas yang tertunda.</p>
          ) : (
            <div className="space-y-4">
              {tugasMendatang.map((tugas) => (
                <TaskItem
                  key={tugas.id}
                  title={`${tugas.jenis_tugas}${tugas.karyawan?.name ? ` - ${tugas.karyawan.name}` : ''}`}
                  time={formatTanggal(tugas.tanggal)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <footer className="pt-4 border-t border-slate-200 text-sm text-slate-500 flex justify-between items-center pb-8">
        <p>© 2026, dibuat dengan ❤️ oleh Tim Koplak.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-slate-800">Tentang kami</a>
          <a href="#" className="hover:text-slate-800">Blog</a>
        </div>
      </footer>
    </div>
  );
}

// Sub-komponen (Jangan dihapus, biarkan di bawah export function)
function StatCard({ title, value, percentage, percentageColor = 'text-[#10b981]', icon }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-medium text-slate-600 text-sm">{title}</h3>
        {icon}
      </div>
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-1 truncate" title={String(value)}>{value}</h2>
        <p className="text-sm text-slate-500">
          <span className={`${percentageColor} font-medium`}>{percentage}</span>
        </p>
      </div>
    </div>
  );
}

function ActivityItem({ title, desc, time, isLast }) {
  return (
    <div className="flex gap-4 relative">
      {!isLast && <div className="absolute left-1.5 top-6 bottom-6 w-0.5 bg-slate-100"></div>}
      <div className="w-3 h-3 bg-[#10b981] rounded-full mt-1.5 z-10 ring-4 ring-white shadow-sm"></div>
      <div>
        <h4 className="font-semibold text-slate-800 text-sm">{title}</h4>
        <p className="text-slate-500 text-sm">{desc}</p>
        <p className="text-slate-400 text-xs mt-1">{time}</p>
      </div>
    </div>
  );
}

function TaskItem({ title, time }) {
  return (
    <div className="flex gap-3 items-start p-3 hover:bg-slate-50 rounded-lg transition-colors group cursor-pointer">
      <div className="mt-0.5">
        <div className="w-5 h-5 border-2 border-slate-300 rounded focus-within:border-[#10b981] flex items-center justify-center bg-white group-hover:border-[#10b981] transition-colors"></div>
      </div>
      <div>
        <h4 className="font-medium text-slate-800 text-sm">{title}</h4>
        <p className="text-slate-500 text-xs mt-0.5">{time}</p>
      </div>
    </div>
  );
}
