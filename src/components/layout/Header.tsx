'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import RoleSwitcher from '../ui/RoleSwitcher';
import { ROLE_LABELS } from '@/lib/constants';
import { Search, Bell, LogOut, User, Activity, CheckCircle, AlertTriangle } from 'lucide-react';

import ThemeToggle from '../theme/ThemeToggle';

interface HeaderProps {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export default function Header({ user }: HeaderProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/patients?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/login';
  };

  const roleMeta = ROLE_LABELS[user.role] || { label: user.role, badge: 'bg-slate-200 text-slate-800' };

  const notifications = [
    { id: 1, title: 'New Lab Test Order', msg: 'CBC report requested for HOSP-2026-000001', type: 'info', time: '10m ago' },
    { id: 2, title: 'Low Stock Alert', msg: 'Cotton Absorbent Roll (60 units remaining)', type: 'warning', time: '30m ago' },
    { id: 3, title: 'Critical Emergency Triage', msg: 'Patient Ramesh Gupta admitted under Critical care', type: 'critical', time: '1h ago' },
  ];

  return (
    <header className="h-16 bg-card border-b border-border px-6 flex items-center justify-between sticky top-0 z-30 no-print">
      {/* Global Search Bar */}
      <form onSubmit={handleSearch} className="relative w-80">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Global Search (UHID, Patient Name, Phone...)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-muted/60 border border-input pl-9 pr-4 py-1.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition"
        />
      </form>

      {/* Header Actions */}
      <div className="flex items-center gap-4">
        {/* Light / Dark Mode Toggle */}
        <ThemeToggle />

        {/* Dev Role Switcher */}
        <RoleSwitcher currentRole={user.role} userName={user.name} />

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-muted-foreground hover:bg-accent hover:text-foreground relative transition"
          >
            <Bell className="w-4 h-4" />
            <span className="w-2 h-2 rounded-full bg-teal-500 absolute top-2 right-2 animate-ping" />
            <span className="w-2 h-2 rounded-full bg-teal-500 absolute top-2 right-2" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-xl shadow-2xl z-50 p-3 space-y-2">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <span className="text-xs font-bold text-foreground">Notifications</span>
                <span className="text-[10px] bg-teal-500/20 text-teal-600 px-2 py-0.5 rounded font-semibold">
                  3 New
                </span>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} className="p-2 rounded-lg bg-muted/40 text-xs space-y-0.5 border border-border/50">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground flex items-center gap-1.5">
                        {n.type === 'critical' ? (
                          <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                        ) : (
                          <CheckCircle className="w-3.5 h-3.5 text-teal-500" />
                        )}
                        {n.title}
                      </span>
                      <span className="text-[10px] text-muted-foreground">{n.time}</span>
                    </div>
                    <p className="text-muted-foreground text-[11px] leading-tight">{n.msg}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="h-6 w-px bg-border" />

        {/* User Info Avatar */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-teal-500/20 text-teal-700 dark:text-teal-300 flex items-center justify-center font-bold text-xs">
            {user.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
          </div>
          <div className="hidden md:block text-left leading-tight">
            <div className="font-semibold text-xs text-foreground">{user.name}</div>
            <div className="flex items-center gap-1 mt-0.5">
              <span className={`text-[10px] font-semibold px-1.5 py-0.2 rounded ${roleMeta.badge}`}>
                {roleMeta.label}
              </span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            title="Logout"
            className="p-2 rounded-xl text-muted-foreground hover:bg-red-500/10 hover:text-red-600 transition ml-1"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
