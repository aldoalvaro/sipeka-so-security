import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MdArrowBack, MdMailOutline, MdPhone, MdWork } from 'react-icons/md';

const dummyKaryawan = [
  { id: 1, initials: "JD", name: "John Doe", role: "CEO at Acme Corp", email: "john@acme.com", phone: "+1 234 567 8900" },
  { id: 2, initials: "JS", name: "Jane Smith", role: "CTO at Tech Solutions", email: "jane@techsol.com", phone: "+1 234 567 8901" },
  { id: 3, initials: "MB", name: "Mike Brown", role: "Sales Director at InnovateCo", email: "mike@innovate.com", phone: "+1 234 567 8902" },
];

export default function KaryawanDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [karyawan, setKaryawan] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      const data = dummyKaryawan.find(k => k.id === Number(id));
      setKaryawan(data);
      setLoading(false);
    }, 500);
  }, [id]); // re-run kalau id di URL berubah

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="w-10 h-10 border-4 border-[#10b981] border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (!karyawan) return (
    <div className="space-y-4">
      <button
        onClick={() => navigate('/karyawan')}
        className="flex items-center gap-2 text-slate-500 hover:text-emerald-600 transition-colors"
      >
        <MdArrowBack className="w-5 h-5" /> Kembali
      </button>
      <p className="text-center text-slate-400 py-10">Karyawan tidak ditemukan.</p>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">

      {/* Tombol Kembali */}
      <button
        onClick={() => navigate('/karyawan')}
        className="flex items-center gap-2 text-slate-500 hover:text-emerald-600 transition-colors"
      >
        <MdArrowBack className="w-5 h-5" /> Kembali ke Daftar Karyawan
      </button>

      {/* Card Detail */}
      <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">

        {/* Avatar + Nama */}
        <div className="flex items-center gap-6 mb-8">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-[#10b981] flex items-center justify-center font-bold text-2xl shrink-0">
            {karyawan.initials}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{karyawan.name}</h1>
            <p className="text-slate-500 mt-1">{karyawan.role}</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-100 mb-6" />

        {/* Info Detail */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-slate-600">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
              <MdWork className="w-5 h-5 text-[#10b981]" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Jabatan</p>
              <p className="font-medium text-slate-800">{karyawan.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-slate-600">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
              <MdMailOutline className="w-5 h-5 text-[#10b981]" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Email</p>
              <p className="font-medium text-slate-800">{karyawan.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-slate-600">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
              <MdPhone className="w-5 h-5 text-[#10b981]" />
            </div>
            <div>
              <p className="text-xs text-slate-400">No. Telepon</p>
              <p className="font-medium text-slate-800">{karyawan.phone}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}