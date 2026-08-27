'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import {
  Siren,
  Plus,
  AlertTriangle,
  Activity,
  CheckCircle,
  X,
  UserCheck,
  Phone,
} from 'lucide-react';
import { TRIAGE_CATEGORIES } from '@/lib/constants';

export default function EmergencyPage() {
  const [triages, setTriages] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const [triageForm, setTriageForm] = useState({
    patientName: '',
    gender: 'Male',
    age: '45',
    phone: '',
    triageCategory: 'CRITICAL',
    chiefComplaint: '',
    temp: '98.6',
    bp: '140/90',
    pulse: '92',
    spo2: '96',
    assignedDoctorId: '',
    notes: '',
  });

  const fetchEmergency = () => {
    setLoading(true);
    fetch('/api/emergency')
      .then((r) => r.json())
      .then((data) => {
        setTriages(data.triages || []);
        setDoctors(data.doctors || []);
        if (data.doctors?.length > 0) {
          setTriageForm((prev) => ({ ...prev, assignedDoctorId: data.doctors[0].id }));
        }
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchEmergency();
  }, []);

  const handleRegisterTriage = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/emergency', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(triageForm),
      });
      if (res.ok) {
        setShowModal(false);
        fetchEmergency();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    try {
      const res = await fetch('/api/emergency', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (res.ok) fetchEmergency();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Siren className="w-5 h-5 text-red-500 animate-pulse" />
              Emergency & Live Triage Dashboard
            </h1>
            <p className="text-xs text-muted-foreground">
              24x7 Resuscitation & Trauma Triage Board (Level 1 Critical, Level 2 Urgent, Level 3 Semi-urgent, Level 4 Non-urgent).
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-lg shadow-red-500/25 transition self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>New Emergency Arrival Check-In</span>
          </button>
        </div>

        {/* Live Triage Board Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {Object.entries(TRIAGE_CATEGORIES).map(([key, info]) => {
            const count = triages.filter((t) => t.triageCategory === key).length;
            return (
              <div key={key} className="bg-card border border-border p-4 rounded-xl shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${info.badge}`}>
                    {key}
                  </span>
                  <span className="text-lg font-bold text-foreground">{count} Active</span>
                </div>
                <div className="text-xs text-muted-foreground font-medium">{info.label}</div>
              </div>
            );
          })}
        </div>

        {/* Live Triage List */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <span className="text-xs font-bold text-foreground">Live Emergency Arrival Stream</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Arrival Time</th>
                  <th className="py-3 px-4">Patient Name</th>
                  <th className="py-3 px-4">Triage Level</th>
                  <th className="py-3 px-4">Chief Complaint & Vitals</th>
                  <th className="py-3 px-4">Assigned Doctor</th>
                  <th className="py-3 px-4">Triage Status</th>
                  <th className="py-3 px-4 text-right">Transition Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {triages.map((t) => {
                  const categoryInfo = TRIAGE_CATEGORIES[t.triageCategory as keyof typeof TRIAGE_CATEGORIES] || { badge: 'bg-slate-200' };
                  return (
                    <tr key={t.id} className="hover:bg-muted/40 transition">
                      <td className="py-3 px-4 text-muted-foreground font-mono text-[11px]">
                        {new Date(t.arrivalTime).toLocaleTimeString()}
                      </td>
                      <td className="py-3 px-4 font-semibold text-foreground">
                        {t.patientName} ({t.age} Yrs / {t.gender})
                      </td>
                      <td className="py-3 px-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${categoryInfo.badge}`}>
                          {t.triageCategory}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-foreground">{t.chiefComplaint}</div>
                        <div className="text-[10px] text-muted-foreground">
                          BP: {t.bp || 'N/A'} • SpO2: {t.spo2 || 'N/A'}% • Pulse: {t.pulse || 'N/A'}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-foreground">
                        {doctors.find((d) => d.id === t.assignedDoctorId)?.user?.name || 'On-Call Emergency Physician'}
                      </td>
                      <td className="py-3 px-4">
                        <span className="bg-red-500/10 text-red-600 dark:text-red-400 font-bold px-2 py-0.5 rounded text-[10px]">
                          {t.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-1">
                        {t.status !== 'ADMITTED' && (
                          <button
                            onClick={() => handleStatusUpdate(t.id, 'ADMITTED')}
                            className="bg-purple-600 hover:bg-purple-500 text-white px-2.5 py-1 rounded text-[11px] font-semibold"
                          >
                            Admit to IPD
                          </button>
                        )}
                        {t.status !== 'DISCHARGED' && (
                          <button
                            onClick={() => handleStatusUpdate(t.id, 'DISCHARGED')}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1 rounded text-[11px] font-semibold"
                          >
                            Discharge
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal: Triage Check-In */}
        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                  <Siren className="w-5 h-5 text-red-500" />
                  Emergency Arrival Triage Form
                </h3>
                <button onClick={() => setShowModal(false)} className="text-muted-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleRegisterTriage} className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Patient Name *</label>
                    <input
                      type="text"
                      required
                      value={triageForm.patientName}
                      onChange={(e) => setTriageForm({ ...triageForm, patientName: e.target.value })}
                      placeholder="Name of patient"
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Triage Level *</label>
                    <select
                      value={triageForm.triageCategory}
                      onChange={(e) => setTriageForm({ ...triageForm, triageCategory: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl font-bold text-red-500"
                    >
                      <option value="CRITICAL">Level 1: CRITICAL (Red)</option>
                      <option value="URGENT">Level 2: URGENT (Orange)</option>
                      <option value="SEMI_URGENT">Level 3: SEMI-URGENT (Yellow)</option>
                      <option value="NON_URGENT">Level 4: NON-URGENT (Green)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Chief Complaint *</label>
                  <textarea
                    required
                    rows={2}
                    value={triageForm.chiefComplaint}
                    onChange={(e) => setTriageForm({ ...triageForm, chiefComplaint: e.target.value })}
                    placeholder="Chest pain, trauma, difficulty breathing..."
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-4 gap-2">
                  <div>
                    <label className="text-[10px] text-muted-foreground font-semibold">BP</label>
                    <input
                      type="text"
                      value={triageForm.bp}
                      onChange={(e) => setTriageForm({ ...triageForm, bp: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-1.5 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-muted-foreground font-semibold">Pulse</label>
                    <input
                      type="text"
                      value={triageForm.pulse}
                      onChange={(e) => setTriageForm({ ...triageForm, pulse: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-1.5 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-muted-foreground font-semibold">SpO2</label>
                    <input
                      type="text"
                      value={triageForm.spo2}
                      onChange={(e) => setTriageForm({ ...triageForm, spo2: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-1.5 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-muted-foreground font-semibold">Temp</label>
                    <input
                      type="text"
                      value={triageForm.temp}
                      onChange={(e) => setTriageForm({ ...triageForm, temp: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-1.5 rounded-lg"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-border">
                  <button
                    type="submit"
                    className="bg-red-600 hover:bg-red-500 text-white px-5 py-2 rounded-xl font-semibold"
                  >
                    Save Triage Entry & Alert Resuscitation
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
