'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import StallAuthModal from '@/components/auth/StallAuthModal';
import {
  Stethoscope,
  BedDouble,
  Pill,
  FlaskConical,
  Scan,
  Receipt,
  Boxes,
  Users,
  Building2,
  Lock,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  Activity,
  KeyRound,
} from 'lucide-react';
import { ROLE_LABELS } from '@/lib/constants';

export default function StallsPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedStall, setSelectedStall] = useState<any | null>(null);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((data) => {
        if (data.user) setUser(data.user);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  const stalls = [
    {
      id: 'doctor',
      role: 'DOCTOR',
      title: 'Doctor Category Stall',
      subtitle: 'OPD Consultations, E-Prescriptions & Clinical Diagnostics',
      icon: Stethoscope,
      color: 'from-blue-600 to-cyan-500',
      bgColor: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30',
      href: '/portal/doctor',
      desc: 'Access patient appointments, record vital observations, prescribe medicines, and order lab/radiology scans.',
    },
    {
      id: 'nurse',
      role: 'NURSE',
      title: 'Nurse Category Stall',
      subtitle: 'IPD Ward Beds, Vitals Entry, MAR & Emergency Triage',
      icon: BedDouble,
      color: 'from-pink-600 to-rose-500',
      bgColor: 'bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/30',
      href: '/portal/nurse',
      desc: 'Manage inpatient ward bed occupancy, record nursing vitals, administer scheduled medications, and triage ER arrivals.',
    },
    {
      id: 'pharmacist',
      role: 'PHARMACIST',
      title: 'Pharmacy Category Stall',
      subtitle: 'Prescription Dispensing, FEFO Batches & Drug Inventory',
      icon: Pill,
      color: 'from-amber-600 to-orange-500',
      bgColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
      href: '/portal/pharmacist',
      desc: 'Fulfill digital prescriptions, select unexpired FEFO medicine batches, track medicine stock, and issue store receipts.',
    },
    {
      id: 'laboratory',
      role: 'LAB_TECH',
      title: 'Laboratory Category Stall',
      subtitle: 'Lab Test Orders, Specimen Tracking & Result Recording',
      icon: FlaskConical,
      color: 'from-cyan-600 to-teal-500',
      bgColor: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/30',
      href: '/portal/laboratory',
      desc: 'Process CBC, KFT, LFT, Lipid profile orders, log sample collection timestamps, and verify test result ranges.',
    },
    {
      id: 'radiology',
      role: 'RADIOLOGY_TECH',
      title: 'Radiology Category Stall',
      subtitle: 'X-Ray, CT Scan, MRI Orders & Image Report Upload',
      icon: Scan,
      color: 'from-teal-600 to-emerald-500',
      bgColor: 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/30',
      href: '/portal/radiology',
      desc: 'Schedule X-Ray, CT, MRI and Ultrasound imaging requests, capture clinical findings, and attach diagnostic reports.',
    },
    {
      id: 'billing',
      role: 'BILLING_STAFF',
      title: 'Billing & Cashier Stall',
      subtitle: 'OPD/IPD Invoices, Payment Receipts & Insurance TPA',
      icon: Receipt,
      color: 'from-emerald-600 to-green-500',
      bgColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
      href: '/portal/billing',
      desc: 'Generate comprehensive patient billing invoices, collect Cash/UPI/Card payments, print official receipts, and process claims.',
    },
    {
      id: 'inventory',
      role: 'INVENTORY_MANAGER',
      title: 'Inventory & Consumables Stall',
      subtitle: 'Medical Stock Ledger, Purchase Orders & Low Alerts',
      icon: Boxes,
      color: 'from-orange-600 to-amber-500',
      bgColor: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/30',
      href: '/portal/inventory',
      desc: 'Maintain central hospital stock ledger, reorder surgical supplies, manage suppliers, and set low-stock triggers.',
    },
    {
      id: 'receptionist',
      role: 'RECEPTIONIST',
      title: 'Reception & Queue Stall',
      subtitle: 'UHID Patient Registration, Token Generation & Booking',
      icon: Users,
      color: 'from-purple-600 to-indigo-500',
      bgColor: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30',
      href: '/portal/receptionist',
      desc: 'Register new patients with unique UHID numbers, issue queue tokens, schedule OPD doctor appointments, and print OPD slips.',
    },
    {
      id: 'admin',
      role: 'HOSPITAL_ADMIN',
      title: 'Admin Hospital Stall',
      subtitle: 'Staff Credential Generator, Roster, Audit & Settings',
      icon: Building2,
      color: 'from-indigo-600 to-purple-600',
      bgColor: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30',
      href: '/portal/admin',
      desc: 'Generate official staff login email and passwords, configure hospital departments, inspect system audit logs, and set permissions.',
    },
  ];

  const handleStallClick = (stall: any) => {
    // Check if user role matches or is SUPER_ADMIN
    if (user && (user.role === stall.role || user.role === 'SUPER_ADMIN')) {
      window.location.href = stall.href;
    } else {
      setSelectedStall(stall);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Banner */}
        <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-purple-950 p-6 rounded-3xl border border-teal-500/30 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-teal-500/20 text-teal-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-teal-500/40 uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Strict Access Portal Hub
              </span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">Hospital Category Stalls</h1>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Every stall category requires official Admin-generated Email & Password credentials. Click any stall below to access its role-gated portal view.
            </p>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-md p-3.5 rounded-2xl border border-slate-700 text-xs shrink-0 font-mono space-y-1">
            <div className="text-[10px] text-slate-400 font-sans uppercase tracking-wider font-bold">Active Staff Session</div>
            <div className="font-bold text-teal-300 font-sans">{user?.name || 'Loading...'}</div>
            <div className="text-[11px] text-slate-300 flex items-center gap-1.5 font-sans">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Role: <span className="font-bold text-amber-300">{ROLE_LABELS[user?.role]?.label || user?.role}</span>
            </div>
          </div>
        </div>

        {/* Stalls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stalls.map((stall) => {
            const Icon = stall.icon;
            const isAuthorized = user && (user.role === stall.role || user.role === 'SUPER_ADMIN');

            return (
              <div
                key={stall.id}
                onClick={() => handleStallClick(stall)}
                className={`group bg-card border border-border hover:border-teal-500/50 rounded-2xl p-5 shadow-sm hover:shadow-xl transition cursor-pointer flex flex-col justify-between relative overflow-hidden`}
              >
                {/* Top Badge */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stall.color} text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition`}>
                      <Icon className="w-6 h-6" />
                    </div>

                    {isAuthorized ? (
                      <span className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2.5 py-1 rounded-xl flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" /> Authenticated
                      </span>
                    ) : (
                      <span className="bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 text-[10px] font-bold px-2.5 py-1 rounded-xl flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5" /> Credential Needed
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-foreground group-hover:text-teal-600 dark:group-hover:text-teal-400 transition">
                    {stall.title}
                  </h3>
                  <p className="text-xs text-teal-600 dark:text-teal-400 font-semibold mb-2">
                    {stall.subtitle}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {stall.desc}
                  </p>
                </div>

                {/* Footer Action */}
                <div className="mt-5 pt-3 border-t border-border flex items-center justify-between text-xs">
                  <span className="text-[10px] font-mono text-muted-foreground font-semibold">
                    Role: {ROLE_LABELS[stall.role]?.label}
                  </span>

                  <button className={`font-semibold flex items-center gap-1 text-xs transition ${
                    isAuthorized ? 'text-teal-600 dark:text-teal-400 group-hover:translate-x-1' : 'text-amber-600 dark:text-amber-400'
                  }`}>
                    {isAuthorized ? (
                      <>
                        <span>Enter Stall</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        <KeyRound className="w-3.5 h-3.5" />
                        <span>Authenticate</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal for Unauthenticated Stall Click */}
        {selectedStall && (
          <StallAuthModal
            targetRole={selectedStall.role}
            stallName={selectedStall.title}
            isOpen={!!selectedStall}
            onClose={() => setSelectedStall(null)}
            onSuccess={() => {
              window.location.href = selectedStall.href;
            }}
          />
        )}
      </div>
    </AppLayout>
  );
}
