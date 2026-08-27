'use client';

import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import {
  FileText,
  Github,
  ShieldCheck,
  CheckCircle,
  Stethoscope,
  BedDouble,
  Pill,
  FlaskConical,
  Scan,
  Receipt,
  Boxes,
  Users,
  Building2,
  Moon,
  Sun,
  Key,
  ExternalLink,
} from 'lucide-react';
import Link from 'next/link';

export default function ReadmePage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Top Header Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 p-6 rounded-3xl text-white shadow-xl flex items-center justify-between border border-teal-500/30">
          <div>
            <span className="bg-teal-500/20 text-teal-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-teal-500/40 uppercase tracking-wider flex items-center gap-1.5 w-fit mb-2">
              <Github className="w-3.5 h-3.5" /> Official GitHub Documentation
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight">AuraCare HMS System Manual & README</h1>
            <p className="text-xs text-slate-300 mt-1">
              Complete technical specification, role-gated category stalls guide, and GitHub setup documentation.
            </p>
          </div>
          <Link
            href="/stalls"
            className="bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-2 transition shrink-0"
          >
            <span>Open Stalls Hub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-card border border-border p-5 rounded-2xl space-y-2">
            <h3 className="font-bold text-foreground flex items-center gap-2 text-sm">
              <Sun className="w-4 h-4 text-amber-500" />
              Dual Light & Dark Mode Engine
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Persisted theme state across all views. Toggle between high-contrast Light Mode and sleek Dark Mode from header navigation.
            </p>
          </div>

          <div className="bg-card border border-border p-5 rounded-2xl space-y-2">
            <h3 className="font-bold text-foreground flex items-center gap-2 text-sm">
              <Key className="w-4 h-4 text-purple-500" />
              Admin Staff Credential Generator
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Hospital Admin generates official category emails & passwords for Doctors, Nurses, and Staff with printable credential cards.
            </p>
          </div>

          <div className="bg-card border border-border p-5 rounded-2xl space-y-2">
            <h3 className="font-bold text-foreground flex items-center gap-2 text-sm">
              <ShieldCheck className="w-4 h-4 text-teal-500" />
              Category Stalls Hub & Role Guards
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Strict role enforcement prevents cross-stall access unless authenticated with that category stall's credentials.
            </p>
          </div>

          <div className="bg-card border border-border p-5 rounded-2xl space-y-2">
            <h3 className="font-bold text-foreground flex items-center gap-2 text-sm">
              <Building2 className="w-4 h-4 text-indigo-500" />
              9 Dedicated Role Portals
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Tailored workflow dashboards for Doctor, Nurse, Pharmacist, Lab Tech, Radiology Tech, Billing, Inventory, Receptionist, & Admin.
            </p>
          </div>
        </div>

        {/* Demo Accounts Table */}
        <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            Official Demo Accounts & Admin Credentials Roster
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/60 border-b border-border text-muted-foreground uppercase font-semibold text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Role / Stall</th>
                  <th className="py-2.5 px-3">Official Email Login</th>
                  <th className="py-2.5 px-3">Default Password</th>
                  <th className="py-2.5 px-3">Category Portal Route</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border font-mono">
                <tr>
                  <td className="py-2.5 px-3 font-sans font-bold text-purple-600 dark:text-purple-400">Super Admin</td>
                  <td className="py-2.5 px-3">admin@auracare.com</td>
                  <td className="py-2.5 px-3 text-teal-600 dark:text-teal-400">password123</td>
                  <td className="py-2.5 px-3 font-sans text-muted-foreground">/portal/admin</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans font-bold text-indigo-600 dark:text-indigo-400">Hospital Admin</td>
                  <td className="py-2.5 px-3">hospadmin@auracare.com</td>
                  <td className="py-2.5 px-3 text-teal-600 dark:text-teal-400">password123</td>
                  <td className="py-2.5 px-3 font-sans text-muted-foreground">/portal/admin</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans font-bold text-blue-600 dark:text-blue-400">Doctor</td>
                  <td className="py-2.5 px-3">dr.sharma@auracare.com</td>
                  <td className="py-2.5 px-3 text-teal-600 dark:text-teal-400">password123</td>
                  <td className="py-2.5 px-3 font-sans text-muted-foreground">/portal/doctor</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans font-bold text-pink-600 dark:text-pink-400">Nurse</td>
                  <td className="py-2.5 px-3">nurse.sunita@auracare.com</td>
                  <td className="py-2.5 px-3 text-teal-600 dark:text-teal-400">password123</td>
                  <td className="py-2.5 px-3 font-sans text-muted-foreground">/portal/nurse</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans font-bold text-amber-600 dark:text-amber-400">Pharmacist</td>
                  <td className="py-2.5 px-3">pharmacist.amit@auracare.com</td>
                  <td className="py-2.5 px-3 text-teal-600 dark:text-teal-400">password123</td>
                  <td className="py-2.5 px-3 font-sans text-muted-foreground">/portal/pharmacist</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans font-bold text-cyan-600 dark:text-cyan-400">Lab Technician</td>
                  <td className="py-2.5 px-3">lab.tech@auracare.com</td>
                  <td className="py-2.5 px-3 text-teal-600 dark:text-teal-400">password123</td>
                  <td className="py-2.5 px-3 font-sans text-muted-foreground">/portal/laboratory</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans font-bold text-teal-600 dark:text-teal-400">Radiology Tech</td>
                  <td className="py-2.5 px-3">radiology.tech@auracare.com</td>
                  <td className="py-2.5 px-3 text-teal-600 dark:text-teal-400">password123</td>
                  <td className="py-2.5 px-3 font-sans text-muted-foreground">/portal/radiology</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans font-bold text-emerald-600 dark:text-emerald-400">Billing Staff</td>
                  <td className="py-2.5 px-3">billing.staff@auracare.com</td>
                  <td className="py-2.5 px-3 text-teal-600 dark:text-teal-400">password123</td>
                  <td className="py-2.5 px-3 font-sans text-muted-foreground">/portal/billing</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans font-bold text-orange-600 dark:text-orange-400">Inventory Manager</td>
                  <td className="py-2.5 px-3">inventory.mgr@auracare.com</td>
                  <td className="py-2.5 px-3 text-teal-600 dark:text-teal-400">password123</td>
                  <td className="py-2.5 px-3 font-sans text-muted-foreground">/portal/inventory</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans font-bold text-purple-600 dark:text-purple-400">Receptionist</td>
                  <td className="py-2.5 px-3">receptionist@auracare.com</td>
                  <td className="py-2.5 px-3 text-teal-600 dark:text-teal-400">password123</td>
                  <td className="py-2.5 px-3 font-sans text-muted-foreground">/portal/receptionist</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
