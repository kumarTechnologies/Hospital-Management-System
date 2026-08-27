'use client';

import React, { useState } from 'react';
import { Activity, ShieldCheck, Lock, Mail, ArrowRight, UserCheck } from 'lucide-react';
import { ROLE_LABELS } from '@/lib/constants';

import ThemeToggle from '@/components/theme/ThemeToggle';

export default function LoginPage() {
  const [email, setEmail] = useState('hospadmin@auracare.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const demoAccounts = [
    { role: 'SUPER_ADMIN', email: 'admin@auracare.com', label: 'Super Admin' },
    { role: 'HOSPITAL_ADMIN', email: 'hospadmin@auracare.com', label: 'Hospital Admin' },
    { role: 'DOCTOR', email: 'dr.sharma@auracare.com', label: 'Doctor (Dr. Sharma)' },
    { role: 'NURSE', email: 'nurse.sunita@auracare.com', label: 'Nurse (Sunita)' },
    { role: 'RECEPTIONIST', email: 'receptionist@auracare.com', label: 'Receptionist' },
    { role: 'PHARMACIST', email: 'pharmacist.amit@auracare.com', label: 'Pharmacist' },
    { role: 'LAB_TECH', email: 'lab.tech@auracare.com', label: 'Lab Technician' },
    { role: 'RADIOLOGY_TECH', email: 'radiology.tech@auracare.com', label: 'Radiology Tech' },
    { role: 'BILLING_STAFF', email: 'billing.staff@auracare.com', label: 'Billing Staff' },
    { role: 'INVENTORY_MANAGER', email: 'inventory.mgr@auracare.com', label: 'Inventory Manager' },
  ];

  const handleLogin = async (e?: React.FormEvent, customEmail?: string) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError('');

    const loginEmail = customEmail || email;

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }

      window.location.href = '/dashboard';
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 flex items-center justify-center p-4 text-foreground selection:bg-teal-500 selection:text-white">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 bg-card/90 backdrop-blur-xl border border-teal-500/20 rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Left Form Branding */}
        <div className="p-8 md:p-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-border">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-500 to-teal-300 text-slate-950 flex items-center justify-center shadow-lg shadow-teal-500/30">
                  <Activity className="w-7 h-7" />
                </div>
                <div>
                  <h1 className="text-xl font-extrabold text-foreground tracking-tight">AuraCare HMS</h1>
                  <p className="text-xs text-teal-400 font-medium">Internal Hospital Portal</p>
                </div>
              </div>
              <ThemeToggle />
            </div>

            <h2 className="text-2xl font-bold text-foreground mb-2">Staff Portal Sign In</h2>
            <p className="text-xs text-muted-foreground mb-6">
              Authorized hospital personnel access point. All operations are strictly audited.
            </p>

            {error && (
              <div className="p-3 mb-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={(e) => handleLogin(e)} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Staff Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@auracare.com"
                    className="w-full bg-muted/60 border border-input pl-10 pr-4 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-muted/60 border border-input pl-10 pr-4 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-500 hover:to-teal-400 text-white font-semibold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-teal-500/25 transition disabled:opacity-50 mt-2"
              >
                {loading ? (
                  <span>Signing in...</span>
                ) : (
                  <>
                    <span>Authenticate & Access Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="mt-8 pt-4 border-t border-border/50 text-[11px] text-muted-foreground flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>256-bit Encrypted Session • Audit Logging Enabled</span>
          </div>
        </div>

        {/* Right Demo Accounts Selector */}
        <div className="p-8 bg-muted/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-teal-400" />
                Dev Quick Role Accounts
              </span>
              <span className="text-[10px] bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded-full font-bold">
                1-Click Login
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground mb-4 leading-relaxed">
              Click any staff role below to instantly log in as that persona and test role-specific workflows (Default password: <code className="bg-muted px-1 rounded text-teal-300">password123</code>):
            </p>

            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
              {demoAccounts.map((acc) => {
                const info = ROLE_LABELS[acc.role] || { badge: 'bg-slate-700 text-slate-200' };
                return (
                  <button
                    key={acc.role}
                    onClick={() => {
                      setEmail(acc.email);
                      handleLogin(undefined, acc.email);
                    }}
                    disabled={loading}
                    className="w-full text-left p-2.5 rounded-xl border border-border/60 bg-card hover:bg-teal-500/10 hover:border-teal-500/40 transition flex items-center justify-between group"
                  >
                    <div>
                      <div className="text-xs font-bold text-foreground flex items-center gap-2">
                        <span>{acc.label}</span>
                        <span className={`text-[9px] px-1.5 py-0.2 rounded font-semibold ${info.badge}`}>
                          {acc.role}
                        </span>
                      </div>
                      <div className="text-[11px] text-muted-foreground font-mono mt-0.5">
                        {acc.email}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-teal-400 group-hover:translate-x-1 transition" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 text-[10px] text-muted-foreground text-center">
            AuraCare Internal Hospital Management System &copy; 2026
          </div>
        </div>

      </div>
    </div>
  );
}
