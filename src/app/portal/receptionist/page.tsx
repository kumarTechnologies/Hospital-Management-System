'use client';

import React, { useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import CategoryGuard from '@/components/auth/CategoryGuard';
import { Users, Plus, CheckCircle, CalendarCheck, Ticket } from 'lucide-react';

export default function ReceptionistPortalPage() {
  const [successMsg, setSuccessMsg] = useState('');
  const [patientForm, setPatientForm] = useState({
    name: 'Siddharth Varma',
    phone: '+91 98999 11223',
    age: '34',
    gender: 'Male',
    city: 'New Delhi',
    department: 'General Medicine',
  });

  const handleRegisterPatient = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(
      `Patient ${patientForm.name} registered! Generated UHID: HOSP-2026-000051 & Issued OPD Token #16.`
    );
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <CategoryGuard allowedRoles={['RECEPTIONIST']} stallName="Receptionist Category Portal">
      <AppLayout>
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 p-6 rounded-3xl text-white shadow-xl flex items-center justify-between">
            <div>
              <span className="bg-purple-500/20 text-purple-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-purple-500/40 uppercase tracking-wider">
                Category Portal • Receptionist Stall
              </span>
              <h1 className="text-xl font-bold tracking-tight mt-1 flex items-center gap-2">
                <Users className="w-6 h-6 text-purple-400" />
                Hospital Reception Desk & Patient Registration
              </h1>
              <p className="text-xs text-slate-300 mt-1">
                Register new patients with unique UHID numbers, issue queue tokens, and book OPD doctor appointments.
              </p>
            </div>
          </div>

          {successMsg && (
            <div className="p-4 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 rounded-2xl text-xs font-bold flex items-center gap-2">
              <CheckCircle className="w-5 h-5 shrink-0" />
              {successMsg}
            </div>
          )}

          {/* Quick Registration Form */}
          <div className="bg-card border border-border rounded-2xl p-5 space-y-4 max-w-2xl mx-auto">
            <h2 className="text-xs font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
              <Ticket className="w-4 h-4 text-purple-500" />
              New Patient UHID Registration & OPD Token Issuer
            </h2>

            <form onSubmit={handleRegisterPatient} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-muted-foreground mb-1">Patient Full Name *</label>
                  <input
                    type="text"
                    required
                    value={patientForm.name}
                    onChange={(e) => setPatientForm({ ...patientForm, name: e.target.value })}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl text-foreground outline-none font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-muted-foreground mb-1">Phone Number *</label>
                  <input
                    type="text"
                    required
                    value={patientForm.phone}
                    onChange={(e) => setPatientForm({ ...patientForm, phone: e.target.value })}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl text-foreground outline-none font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-muted-foreground mb-1">Age (Years) *</label>
                  <input
                    type="number"
                    required
                    value={patientForm.age}
                    onChange={(e) => setPatientForm({ ...patientForm, age: e.target.value })}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl text-foreground outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-muted-foreground mb-1">Gender *</label>
                  <select
                    value={patientForm.gender}
                    onChange={(e) => setPatientForm({ ...patientForm, gender: e.target.value })}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl text-foreground outline-none"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-muted-foreground mb-1">City *</label>
                  <input
                    type="text"
                    value={patientForm.city}
                    onChange={(e) => setPatientForm({ ...patientForm, city: e.target.value })}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl text-foreground outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-muted-foreground mb-1">OPD Department *</label>
                <select
                  value={patientForm.department}
                  onChange={(e) => setPatientForm({ ...patientForm, department: e.target.value })}
                  className="w-full bg-muted/60 border border-input p-2.5 rounded-xl font-semibold text-foreground outline-none"
                >
                  <option value="General Medicine">General Medicine (Dr. Vikram Sharma)</option>
                  <option value="Cardiology">Cardiology (Dr. Ananya Gupta)</option>
                  <option value="Nephrology">Nephrology (Dr. Suresh Patel)</option>
                </select>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-6 py-2.5 rounded-xl shadow flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Issue UHID & Print Token Slip
                </button>
              </div>
            </form>
          </div>
        </div>
      </AppLayout>
    </CategoryGuard>
  );
}
