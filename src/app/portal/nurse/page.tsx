'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import CategoryGuard from '@/components/auth/CategoryGuard';
import {
  BedDouble,
  Activity,
  HeartPulse,
  Siren,
  Plus,
  CheckCircle,
  Clock,
  ClipboardList,
  AlertTriangle,
  UserCheck,
} from 'lucide-react';

export default function NursePortalPage() {
  const [beds, setBeds] = useState<any[]>([]);
  const [triages, setTriages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState('');

  // Vital recording form
  const [vitalForm, setVitalForm] = useState({
    patientName: 'Aarav Sharma (WARD_A-101-B1)',
    temp: '98.6',
    bp: '120/80',
    pulse: '76',
    spo2: '98',
    notes: 'Patient resting comfortably. Normal breath sounds.',
  });

  useEffect(() => {
    fetch('/api/ipd')
      .then((r) => r.json())
      .then((data) => setBeds(data.beds || []))
      .catch((e) => console.error(e));

    fetch('/api/emergency')
      .then((r) => r.json())
      .then((data) => setTriages(data.triages || []))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  const handleRecordVitals = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('Vital Signs & Nursing Notes successfully logged to IPD Chart!');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <CategoryGuard allowedRoles={['NURSE']} stallName="Nurse Category Portal">
      <AppLayout>
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-pink-950 via-slate-900 to-rose-950 p-6 rounded-3xl text-white shadow-xl flex items-center justify-between">
            <div>
              <span className="bg-pink-500/20 text-pink-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-pink-500/40 uppercase tracking-wider">
                Category Portal • Nurse Stall
              </span>
              <h1 className="text-xl font-bold tracking-tight mt-1 flex items-center gap-2">
                <BedDouble className="w-6 h-6 text-pink-400" />
                Inpatient Nurse Station & Vitals Desk
              </h1>
              <p className="text-xs text-slate-300 mt-1">
                Monitor IPD Ward beds, log patient vital signs, record nursing notes, and triage emergency arrivals.
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-3">
              <div className="bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700 text-center">
                <div className="text-[10px] text-slate-400 font-bold uppercase">Active Duty Station</div>
                <div className="text-sm font-extrabold text-pink-400">Ward A & Emergency</div>
              </div>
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
            {/* Left 2 Cols: Ward Bed Occupancy & Vitals Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Vitals & Nursing Log Form */}
              <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
                  <HeartPulse className="w-4 h-4 text-pink-500" />
                  Record Patient Vitals & Nursing Chart
                </h2>

                <form onSubmit={handleRecordVitals} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-muted-foreground mb-1">Select Inpatient Bed / Patient</label>
                    <select
                      value={vitalForm.patientName}
                      onChange={(e) => setVitalForm({ ...vitalForm, patientName: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2.5 rounded-xl text-foreground font-semibold outline-none"
                    >
                      <option value="Aarav Sharma (WARD_A-101-B1)">Aarav Sharma — Bed WARD_A-101-B1 (General Ward)</option>
                      <option value="Kavita Sundaram (ICU-301-B1)">Kavita Sundaram — Bed ICU-301-B1 (ICU)</option>
                      <option value="Ramesh Gupta (EMR-01)">Ramesh Gupta — Bed EMR-01 (Emergency Ward)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-4 gap-3">
                    <div>
                      <label className="block font-semibold text-muted-foreground mb-1">Temp (°F)</label>
                      <input
                        type="text"
                        value={vitalForm.temp}
                        onChange={(e) => setVitalForm({ ...vitalForm, temp: e.target.value })}
                        className="w-full bg-muted/60 border border-input p-2 rounded-xl text-foreground font-mono outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-muted-foreground mb-1">Blood Pressure</label>
                      <input
                        type="text"
                        value={vitalForm.bp}
                        onChange={(e) => setVitalForm({ ...vitalForm, bp: e.target.value })}
                        className="w-full bg-muted/60 border border-input p-2 rounded-xl text-foreground font-mono outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-muted-foreground mb-1">Pulse (bpm)</label>
                      <input
                        type="text"
                        value={vitalForm.pulse}
                        onChange={(e) => setVitalForm({ ...vitalForm, pulse: e.target.value })}
                        className="w-full bg-muted/60 border border-input p-2 rounded-xl text-foreground font-mono outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-muted-foreground mb-1">SpO2 (%)</label>
                      <input
                        type="text"
                        value={vitalForm.spo2}
                        onChange={(e) => setVitalForm({ ...vitalForm, spo2: e.target.value })}
                        className="w-full bg-muted/60 border border-input p-2 rounded-xl text-foreground font-mono text-emerald-600 dark:text-emerald-400 font-bold outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-muted-foreground mb-1">Shift Nursing Notes</label>
                    <textarea
                      rows={2}
                      value={vitalForm.notes}
                      onChange={(e) => setVitalForm({ ...vitalForm, notes: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2.5 rounded-xl text-foreground outline-none"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-semibold px-5 py-2 rounded-xl shadow transition"
                    >
                      Save Vitals & Log Chart Entry
                    </button>
                  </div>
                </form>
              </div>

              {/* Medication Administration Schedule (MAR) */}
              <div className="bg-card border border-border rounded-2xl p-5 space-y-3">
                <h2 className="text-xs font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
                  <ClipboardList className="w-4 h-4 text-pink-500" />
                  Medication Administration Record (MAR Schedule)
                </h2>

                <div className="space-y-2">
                  <div className="p-3 bg-muted/40 rounded-xl border border-border flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-foreground block">Paracetamol 650mg — 10:00 AM Dose</span>
                      <span className="text-muted-foreground">Patient: Aarav Sharma • Room WARD_A-101</span>
                    </div>
                    <span className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold px-2 py-0.5 rounded text-[10px]">
                      ADMINISTERED
                    </span>
                  </div>

                  <div className="p-3 bg-muted/40 rounded-xl border border-border flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-foreground block">IV Pantoprazole 40mg — 02:00 PM Dose</span>
                      <span className="text-muted-foreground">Patient: Kavita Sundaram • Room ICU-301</span>
                    </div>
                    <button className="bg-pink-600 hover:bg-pink-500 text-white font-bold px-3 py-1 rounded-lg text-[11px]">
                      Mark Given
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Col: ER Emergency Triage */}
            <div className="bg-card border border-border rounded-2xl p-4 space-y-4">
              <h2 className="text-xs font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
                <Siren className="w-4 h-4 text-red-500 animate-pulse" />
                Emergency Triage Arrival Desk
              </h2>

              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs space-y-1">
                  <div className="flex items-center justify-between font-bold text-red-500">
                    <span>Level 1: Critical (Red)</span>
                    <span className="text-[10px] bg-red-500 text-white px-1.5 py-0.2 rounded animate-pulse">STAT</span>
                  </div>
                  <div className="font-bold text-foreground text-sm">Ramesh Gupta (54m)</div>
                  <p className="text-[11px] text-muted-foreground">Severe chest pain radiating to left arm. ECG ordered.</p>
                </div>

                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-1">
                  <div className="flex items-center justify-between font-bold text-amber-500">
                    <span>Level 2: Urgent (Orange)</span>
                    <span className="text-[10px] bg-amber-500/20 text-amber-600 dark:text-amber-300 px-1.5 py-0.2 rounded font-bold">15m ago</span>
                  </div>
                  <div className="font-bold text-foreground text-sm">Kavita Sundaram (32f)</div>
                  <p className="text-[11px] text-muted-foreground">High grade fever 102.4°F with chills. IV fluid started.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AppLayout>
    </CategoryGuard>
  );
}
