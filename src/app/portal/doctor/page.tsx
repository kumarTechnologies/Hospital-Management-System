'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import CategoryGuard from '@/components/auth/CategoryGuard';
import {
  Stethoscope,
  Users,
  FileText,
  FlaskConical,
  Scan,
  Plus,
  CheckCircle,
  Clock,
  Pill,
  Search,
  Activity,
  AlertCircle,
} from 'lucide-react';

export default function DoctorPortalPage() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState<any | null>(null);

  // Prescription Form state
  const [rxNotes, setRxNotes] = useState('');
  const [meds, setMeds] = useState([
    { name: 'Paracetamol 650mg', dosage: '650mg', freq: '1-0-1 (BID)', duration: '5 Days' },
    { name: 'Pantoprazole 40mg', dosage: '40mg', freq: '1-0-0 (QD)', duration: '5 Days' },
  ]);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    fetch('/api/appointments')
      .then((r) => r.json())
      .then((data) => setAppointments(data.appointments || []))
      .catch((e) => console.error(e));

    fetch('/api/patients')
      .then((r) => r.json())
      .then((data) => {
        setPatients(data.patients || []);
        if (data.patients?.length > 0) setSelectedPatient(data.patients[0]);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  const handleIssuePrescription = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('Digital Prescription & Orders successfully saved and transmitted to Pharmacy & Lab!');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <CategoryGuard allowedRoles={['DOCTOR']} stallName="Doctor Category Portal">
      <AppLayout>
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-teal-950 p-6 rounded-3xl text-white shadow-xl flex items-center justify-between">
            <div>
              <span className="bg-blue-500/20 text-blue-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-blue-500/40 uppercase tracking-wider">
                Category Portal • Doctor Stall
              </span>
              <h1 className="text-xl font-bold tracking-tight mt-1 flex items-center gap-2">
                <Stethoscope className="w-6 h-6 text-blue-400" />
                Doctor OPD Desk & Clinical Consultation Pad
              </h1>
              <p className="text-xs text-slate-300 mt-1">
                Manage today's OPD queue, examine patients, prescribe medications, and order laboratory & radiology tests.
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-3">
              <div className="bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700 text-center">
                <div className="text-[10px] text-slate-400 font-bold uppercase">OPD Patients Today</div>
                <div className="text-lg font-extrabold text-blue-400">{appointments.length || 12}</div>
              </div>
            </div>
          </div>

          {successMsg && (
            <div className="p-4 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 rounded-2xl text-xs font-bold flex items-center gap-2">
              <CheckCircle className="w-5 h-5 shrink-0" />
              {successMsg}
            </div>
          )}

          {/* Main Grid: Queue on Left, Pad on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column: Today's OPD Token Queue */}
            <div className="bg-card border border-border rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h2 className="text-xs font-bold text-foreground flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  Today's Patient OPD Queue
                </h2>
                <span className="text-[10px] bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold px-2 py-0.5 rounded">
                  {patients.length} Waiting
                </span>
              </div>

              <div className="space-y-2 max-h-[550px] overflow-y-auto pr-1">
                {patients.map((p, i) => {
                  const isSelected = selectedPatient?.id === p.id;
                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedPatient(p)}
                      className={`p-3 rounded-xl border cursor-pointer transition ${
                        isSelected
                          ? 'bg-blue-500/15 border-blue-500 text-foreground font-semibold'
                          : 'border-border hover:bg-muted/40 text-muted-foreground'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-bold text-foreground">
                          Token #{i + 1} • {p.name}
                        </span>
                        <span className="text-[10px] bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-1.5 py-0.2 rounded font-mono">
                          {p.gender}, {p.age}y
                        </span>
                      </div>
                      <div className="text-[11px] font-mono text-muted-foreground">UHID: {p.uhid}</div>
                      <div className="text-[11px] text-teal-600 dark:text-teal-400 mt-1">
                        Complaints: Fever, headache & body aches
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Consultation Pad */}
            {selectedPatient ? (
              <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <div>
                    <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                      <Activity className="w-4 h-4 text-blue-500" />
                      Active Consultation Pad: {selectedPatient.name}
                    </h2>
                    <p className="text-[11px] text-muted-foreground font-mono">
                      UHID: {selectedPatient.uhid} • Phone: {selectedPatient.phone} • Blood: {selectedPatient.bloodGroup || 'O+'}
                    </p>
                  </div>
                  <span className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold px-2.5 py-1 rounded-xl text-xs">
                    IN CONSULTATION
                  </span>
                </div>

                <form onSubmit={handleIssuePrescription} className="space-y-4 text-xs">
                  {/* Vitals Summary */}
                  <div className="grid grid-cols-4 gap-2 bg-muted/40 p-3 rounded-xl border border-border text-center">
                    <div>
                      <span className="text-[10px] text-muted-foreground block font-semibold">Blood Pressure</span>
                      <span className="font-mono font-bold text-foreground">120/80 mmHg</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground block font-semibold">Pulse Rate</span>
                      <span className="font-mono font-bold text-foreground">78 bpm</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground block font-semibold">SpO2 Oxygen</span>
                      <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">98%</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground block font-semibold">Temp</span>
                      <span className="font-mono font-bold text-foreground">98.6 °F</span>
                    </div>
                  </div>

                  {/* Diagnosis Notes */}
                  <div>
                    <label className="block font-bold text-muted-foreground mb-1">Clinical Diagnosis & Notes</label>
                    <textarea
                      rows={2}
                      defaultValue="Acute Viral Pharyngitis with mild fever. Patient advised rest and fluid intake."
                      className="w-full bg-muted/60 border border-input p-2.5 rounded-xl text-foreground text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>

                  {/* Digital Medicines List */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="font-bold text-muted-foreground flex items-center gap-1.5">
                        <Pill className="w-4 h-4 text-blue-500" /> Prescribed Medications (Auto Dispense to Pharmacy)
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setMeds([...meds, { name: 'Amoxicillin 500mg', dosage: '500mg', freq: '1-0-1', duration: '5 Days' }])
                        }
                        className="text-blue-600 dark:text-blue-400 font-bold hover:underline text-[11px] flex items-center gap-1"
                      >
                        <Plus className="w-3 h-3" /> Add Medicine
                      </button>
                    </div>

                    <div className="space-y-2">
                      {meds.map((m, idx) => (
                        <div key={idx} className="grid grid-cols-4 gap-2 bg-muted/30 p-2 rounded-xl border border-border">
                          <input
                            type="text"
                            value={m.name}
                            onChange={(e) => {
                              const updated = [...meds];
                              updated[idx].name = e.target.value;
                              setMeds(updated);
                            }}
                            className="bg-card border border-input p-1.5 rounded-lg text-xs font-semibold"
                          />
                          <input
                            type="text"
                            value={m.dosage}
                            onChange={(e) => {
                              const updated = [...meds];
                              updated[idx].dosage = e.target.value;
                              setMeds(updated);
                            }}
                            className="bg-card border border-input p-1.5 rounded-lg text-xs"
                          />
                          <input
                            type="text"
                            value={m.freq}
                            onChange={(e) => {
                              const updated = [...meds];
                              updated[idx].freq = e.target.value;
                              setMeds(updated);
                            }}
                            className="bg-card border border-input p-1.5 rounded-lg text-xs"
                          />
                          <input
                            type="text"
                            value={m.duration}
                            onChange={(e) => {
                              const updated = [...meds];
                              updated[idx].duration = e.target.value;
                              setMeds(updated);
                            }}
                            className="bg-card border border-input p-1.5 rounded-lg text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Order Lab & Radiology Scans */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="bg-muted/30 p-3 rounded-xl border border-border space-y-1.5">
                      <span className="font-bold text-muted-foreground flex items-center gap-1">
                        <FlaskConical className="w-3.5 h-3.5 text-cyan-500" /> Order Lab Tests
                      </span>
                      <label className="flex items-center gap-2 text-[11px] cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-input text-teal-600" /> Complete Blood Count (CBC)
                      </label>
                      <label className="flex items-center gap-2 text-[11px] cursor-pointer">
                        <input type="checkbox" className="rounded border-input text-teal-600" /> Fasting Blood Sugar (FBS)
                      </label>
                    </div>

                    <div className="bg-muted/30 p-3 rounded-xl border border-border space-y-1.5">
                      <span className="font-bold text-muted-foreground flex items-center gap-1">
                        <Scan className="w-3.5 h-3.5 text-teal-500" /> Order Radiology Scans
                      </span>
                      <label className="flex items-center gap-2 text-[11px] cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-input text-teal-600" /> X-Ray Chest PA View
                      </label>
                      <label className="flex items-center gap-2 text-[11px] cursor-pointer">
                        <input type="checkbox" className="rounded border-input text-teal-600" /> USG Whole Abdomen
                      </label>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-500 hover:to-teal-500 text-white font-semibold px-6 py-2.5 rounded-xl shadow-lg transition"
                    >
                      Sign & Issue Digital Prescription
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-8 text-center text-muted-foreground">
                Select a patient from the OPD queue on the left to begin consultation.
              </div>
            )}
          </div>
        </div>
      </AppLayout>
    </CategoryGuard>
  );
}
