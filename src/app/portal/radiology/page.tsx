'use client';

import React, { useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import CategoryGuard from '@/components/auth/CategoryGuard';
import {
  Scan,
  CheckCircle,
  Clock,
  FileText,
  Activity,
} from 'lucide-react';

export default function RadiologyPortalPage() {
  const [successMsg, setSuccessMsg] = useState('');
  const [findings, setFindings] = useState(
    'Both lung fields are clear. Cardiac shadow is within normal limits. Costophrenic angles are clear. No evidence of active infiltration or consolidation.'
  );

  const handleSaveReport = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('Radiology Imaging Report & Clinical Findings successfully released!');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <CategoryGuard allowedRoles={['RADIOLOGY_TECH']} stallName="Radiology Category Portal">
      <AppLayout>
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-emerald-950 p-6 rounded-3xl text-white shadow-xl flex items-center justify-between">
            <div>
              <span className="bg-teal-500/20 text-teal-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-teal-500/40 uppercase tracking-wider">
                Category Portal • Radiology Stall
              </span>
              <h1 className="text-xl font-bold tracking-tight mt-1 flex items-center gap-2">
                <Scan className="w-6 h-6 text-teal-400" />
                Radiology Imaging Desk & Scan Report Upload
              </h1>
              <p className="text-xs text-slate-300 mt-1">
                Schedule X-Ray, CT Scan, MRI & USG procedures, document radiologist findings, and attach official scan reports.
              </p>
            </div>
          </div>

          {successMsg && (
            <div className="p-4 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 rounded-2xl text-xs font-bold flex items-center gap-2">
              <CheckCircle className="w-5 h-5 shrink-0" />
              {successMsg}
            </div>
          )}

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-card border border-border rounded-2xl p-4 space-y-3">
              <h2 className="text-xs font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
                <Clock className="w-4 h-4 text-teal-500" />
                Imaging Requests Queue
              </h2>

              <div className="space-y-2">
                <div className="p-3 rounded-xl border border-teal-500 bg-teal-500/10 text-xs">
                  <div className="flex justify-between font-bold text-foreground">
                    <span>Aarav Sharma</span>
                    <span className="text-[10px] bg-teal-500 text-white px-1.5 py-0.2 rounded font-mono">RAD-XRAY</span>
                  </div>
                  <div className="text-[11px] text-muted-foreground font-mono">HOSP-2026-000001 • X-Ray Chest PA View</div>
                  <div className="text-[10px] text-teal-600 dark:text-teal-400 mt-1 font-semibold">
                    Ordered by Dr. Vikram Sharma
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-5 space-y-4">
              <h2 className="text-xs font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
                <FileText className="w-4 h-4 text-teal-500" />
                Radiology Findings & Impression Entry
              </h2>

              <form onSubmit={handleSaveReport} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-muted-foreground mb-1">Radiologist Clinical Impression *</label>
                  <textarea
                    rows={4}
                    value={findings}
                    onChange={(e) => setFindings(e.target.value)}
                    className="w-full bg-muted/60 border border-input p-2.5 rounded-xl text-xs text-foreground outline-none"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-2.5 rounded-xl shadow transition"
                  >
                    Release Radiology Report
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
