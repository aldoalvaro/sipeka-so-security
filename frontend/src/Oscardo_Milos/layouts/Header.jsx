import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MdSearch, MdMenu, MdLogout } from 'react-icons/md';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (!window.confirm('Yakin ingin logout?')) return;
    await logout();
    navigate('/login', { replace: true });
  };

  const initial = user?.name ? user.name.charAt(0).toUpperCase() : 'A';

  return (
    <header className="h-16 bg-white flex items-center justify-between px-6 z-10 border-b border-slate-200">
      <div className="flex items-center w-full max-w-md relative">
        <MdSearch className="w-5 h-5 text-slate-400 absolute left-3" />
        <input
          type="text"
          placeholder="Search..."
          className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10b981] focus:border-transparent transition-all"
        />
      </div>
      <div className="flex items-center gap-4">
        <button className="text-slate-500 hover:text-slate-700">
          <MdMenu className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 text-slate-700 px-3 py-1.5 rounded-full">
          <div className="w-6 h-6 bg-[#10b981] rounded-full flex items-center justify-center text-white text-xs font-bold">
            {initial}
          </div>
          <span className="text-sm font-medium">
            {user?.name || 'Account'}
          </span>
        </div>
        <button
          onClick={handleLogout}
          title="Logout"
          className="flex items-center gap-1 text-slate-500 hover:text-red-600 transition-colors"
        >
          <MdLogout className="w-5 h-5" />
          <span className="text-sm font-medium hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
