'use client';

import React, { useState } from 'react';
import { USER_ROLES, ROLE_LABELS } from '@/lib/constants';
import { ShieldAlert, RefreshCw, UserCheck, ChevronDown } from 'lucide-react';

interface RoleSwitcherProps {
  currentRole: string;
  userName: string;
  onRoleSwitched?: () => void;
}

export default function RoleSwitcher({ currentRole, userName, onRoleSwitched }: RoleSwitcherProps) {
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const roles = Object.keys(USER_ROLES);

  const handleRoleChange = async (role: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/switch-role', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetRole: role }),
      });
      if (res.ok) {
        if (onRoleSwitched) onRoleSwitched();
        window.location.reload();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setIsOpen(false);
    }
  };

  const activeLabel = ROLE_LABELS[currentRole] || { label: currentRole, badge: 'bg-slate-200 text-slate-800' };

  return (
    <div className="relative demo-role-switcher">
      <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-lg text-xs">
        <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
        <span className="hidden sm:inline font-medium text-amber-700 dark:text-amber-300">Dev Role Switcher:</span>
        <button
          onClick={() => setIsOpen(!isOpen)}
          disabled={loading}
          className={`flex items-center gap-1.5 font-semibold px-2 py-0.5 rounded transition ${activeLabel.badge}`}
        >
          {loading ? <RefreshCw className="w-3 h-3 animate-spin" /> : <UserCheck className="w-3 h-3" />}
          <span>{activeLabel.label}</span>
          <ChevronDown className="w-3 h-3 opacity-70" />
        </button>
      </div>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-card border border-border rounded-xl shadow-2xl z-50 p-2 space-y-1">
          <div className="px-2 py-1 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
            Switch Staff View (Instant Dev Test)
          </div>
          <div className="max-h-72 overflow-y-auto space-y-1">
            {roles.map((r) => {
              const info = ROLE_LABELS[r];
              const isSelected = r === currentRole;
              return (
                <button
                  key={r}
                  onClick={() => handleRoleChange(r)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between transition ${
                    isSelected ? 'bg-teal-500/15 font-semibold text-teal-600 dark:text-teal-400' : 'hover:bg-accent text-foreground'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-teal-500' : 'bg-slate-300 dark:bg-slate-700'}`} />
                    {info.label}
                  </span>
                  {isSelected && <span className="text-[10px] bg-teal-500 text-white px-1.5 py-0.2 rounded font-bold">Active</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
