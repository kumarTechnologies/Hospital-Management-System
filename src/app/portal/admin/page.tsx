'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import CategoryGuard from '@/components/auth/CategoryGuard';
import {
  Building2,
  Key,
  ShieldCheck,
  Users,
  Activity,
  History,
  ArrowRight,
  Plus,
} from 'lucide-react';
import Link from 'next/link';

export default function AdminPortalPage() {
  const [usersCount, setUsersCount] = useState(13);

  return (
    <CategoryGuard allowedRoles={['HOSPITAL_ADMIN', 'SUPER_ADMIN']} stallName="Admin Hospital Category Portal">
      <AppLayout>
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 p-6 rounded-3xl text-white shadow-xl flex items-center justify-between">
            <div>
              <span className="bg-indigo-500/20 text-indigo-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-indigo-500/40 uppercase tracking-wider">
                Category Portal • Admin Hospital Stall
              </span>
              <h1 className="text-xl font-bold tracking-tight mt-1 flex items-center gap-2">
                <Building2 className="w-6 h-6 text-indigo-400" />
                Hospital Administration & Staff Credential Management
              </h1>
              <p className="text-xs text-slate-300 mt-1">
                Generate official category staff credentials (email & password), inspect audit trails, and manage hospital departments.
              </p>
            </div>
            <Link
              href="/staff"
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-5 py-2.5 rounded-2xl text-xs flex items-center gap-2 shadow"
            >
              <Key className="w-4 h-4" /> Manage Staff Credentials
            </Link>
          </div>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              href="/staff"
              className="bg-card border border-border hover:border-indigo-500/50 p-5 rounded-2xl shadow-sm transition space-y-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                <Key className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-foreground group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition text-sm">
                  Generate Staff Credentials
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Issue Email & Passwords for Doctors, Nurses, Pharmacists & Staff members.
                </p>
              </div>
              <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                <span>Open Staff Roster</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
              </div>
            </Link>

            <Link
              href="/audit"
              className="bg-card border border-border hover:border-indigo-500/50 p-5 rounded-2xl shadow-sm transition space-y-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                <History className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-foreground group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition text-sm">
                  System Audit Logs
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Inspect 256-bit encrypted audit trails of all hospital logins and operations.
                </p>
              </div>
              <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                <span>View Audit Logs</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
              </div>
            </Link>

            <Link
              href="/stalls"
              className="bg-card border border-border hover:border-indigo-500/50 p-5 rounded-2xl shadow-sm transition space-y-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-foreground group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition text-sm">
                  Category Stalls Hub
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  View status of all 9 hospital stalls and switch portal accounts.
                </p>
              </div>
              <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                <span>Open Stalls Hub</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
              </div>
            </Link>
          </div>
        </div>
      </AppLayout>
    </CategoryGuard>
  );
}
