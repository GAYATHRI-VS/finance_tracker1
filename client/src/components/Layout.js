import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const NavItem = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
        isActive
          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
          : 'text-obsidian-400 hover:text-obsidian-100 hover:bg-obsidian-800'
      }`
    }
  >
    <span className="text-lg">{icon}</span>
    <span>{label}</span>
  </NavLink>
);

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const initials = user?.name?.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="min-h-screen bg-obsidian-950 flex">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-obsidian-900 border-r border-obsidian-800
        transform transition-transform duration-300 lg:translate-x-0 lg:static lg:flex flex-col
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Logo */}
        <div className="p-6 border-b border-obsidian-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-500 rounded-lg flex items-center justify-center">
              <span className="text-obsidian-950 font-display font-bold text-lg">F</span>
            </div>
            <div>
              <h1 className="font-display font-bold text-obsidian-50 text-lg leading-none">FinTrack</h1>
              <p className="text-obsidian-500 text-xs mt-0.5">Personal Finance</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          <p className="text-obsidian-600 text-xs font-medium uppercase tracking-widest px-4 mb-3">Menu</p>
          <NavItem to="/dashboard" icon="◈" label="Dashboard" />
          <NavItem to="/transactions" icon="⇌" label="Transactions" />
        </nav>

        {/* User info */}
        <div className="p-4 border-t border-obsidian-800">
          <div className="flex items-center gap-3 px-2 mb-3">
            <div className="w-9 h-9 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-obsidian-950 font-bold text-sm">{initials}</span>
            </div>
            <div className="min-w-0">
              <p className="text-obsidian-100 text-sm font-medium truncate">{user?.name}</p>
              <p className="text-obsidian-500 text-xs truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2.5 rounded-lg text-obsidian-400 hover:text-rose-400
                       hover:bg-rose-500/10 text-sm transition-all duration-200 flex items-center gap-3"
          >
            <span>⎋</span> Sign out
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-obsidian-900 border-b border-obsidian-800">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-emerald-500 rounded-md flex items-center justify-center">
              <span className="text-obsidian-950 font-display font-bold text-sm">F</span>
            </div>
            <span className="font-display font-bold text-obsidian-50">FinTrack</span>
          </div>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-obsidian-400 hover:text-obsidian-100 text-xl"
          >
            ☰
          </button>
        </header>

        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
