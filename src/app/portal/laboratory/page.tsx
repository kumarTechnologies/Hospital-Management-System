'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import CategoryGuard from '@/components/auth/CategoryGuard';
import {
  FlaskConical,
  CheckCircle,
  Clock,
  FileCheck,
  Plus,
  Microscope,
} from 'lucide-react';

export default function LaboratoryPortalPage() {
  const [successMsg, setSuccessMsg] = useState('');
  const [resultVal, setResultVal] = useState('Hemoglobin: 13.5 g/dL, TLC: 7,200 /cu mm, Platelets: 2.5 Lakhs');

  const handleSaveResult = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('Laboratory Test Result successfully recorded & verified!');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <CategoryGuard allowedRoles={['LAB_TECH']} stallName="Laboratory Category Portal">
      <AppLayout>
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-teal-950 p-6 rounded-3xl text-white shadow-xl flex items-center justify-between">
            <div>
              <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-cyan-500/40 uppercase tracking-wider">
                Category Portal • Laboratory Stall
              </span>
              <h1 className="text-xl font-bold tracking-tight mt-1 flex items-center gap-2">
                <FlaskConical className="w-6 h-6 text-cyan-400" />
                Laboratory Diagnostics & Specimen Result Desk
              </h1>
              <p className="text-xs text-slate-300 mt-1">
                Process specimen orders, log sample collection timestamps, input diagnostic values, and verify normal ranges.
              </p>
            </div>
          </div>

          {successMsg && (
            <div className="p-4 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 rounded-2xl text-xs font-bold flex items-center gap-2">
              <CheckCircle className="w-5 h-5 shrink-0" />
              {successMsg}
            </div>
          )}

          {/* Pending Lab Test Orders */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-card border border-border rounded-2xl p-4 space-y-3">
              <h2 className="text-xs font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
                <Clock className="w-4 h-4 text-cyan-500" />
                Pending Lab Orders Queue
              </h2>

              <div className="space-y-2">
                <div className="p-3 rounded-xl border border-cyan-500 bg-cyan-500/10 text-xs">
                  <div className="flex justify-between font-bold text-foreground">
                    <span>Aarav Sharma</span>
                    <span className="text-[10px] bg-cyan-500 text-white px-1.5 py-0.2 rounded font-mono">LAB-CBC</span>
                  </div>
                  <div className="text-[11px] text-muted-foreground font-mono">HOSP-2026-000001 • Blood (EDTA)</div>
                  <div className="text-[10px] text-cyan-600 dark:text-cyan-400 mt-1 font-semibold">
                    Ordered by Dr. Vikram Sharma
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-border bg-muted/30 text-xs opacity-75">
                  <div className="flex justify-between font-bold text-foreground">
                    <span>Kavita Sundaram</span>
                    <span className="text-[10px] bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-1.5 py-0.2 rounded font-mono">LAB-KFT</span>
                  </div>
                  <div className="text-[11px] text-muted-foreground font-mono">HOSP-2026-000002 • Serum</div>
                </div>
              </div>
            </div>

            {/* Test Result Input Pad */}
            <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-5 space-y-4">
              <h2 className="text-xs font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
                <Microscope className="w-4 h-4 text-cyan-500" />
                Enter Test Results & Reference Range Verification
              </h2>

              <form onSubmit={handleSaveResult} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3 bg-muted/30 p-3 rounded-xl border border-border">
                  <div>
                    <span className="text-muted-foreground block text-[10px]">Test Name</span>
                    <span className="font-bold text-foreground text-sm">Complete Blood Count (CBC)</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block text-[10px]">Reference Normal Range</span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">12.0 - 16.0 g/dL (Hb)</span>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-muted-foreground mb-1">Measured Laboratory Values *</label>
                  <textarea
                    rows={3}
                    value={resultVal}
                    onChange={(e) => setResultVal(e.target.value)}
                    className="w-full bg-muted/60 border border-input p-2.5 rounded-xl font-mono text-xs text-foreground outline-none"
                  />
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-6 py-2.5 rounded-xl shadow transition"
                  >
                    Verify & Release Lab Report
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </AppLayout>
    </CategoryGuard>
  );
}
