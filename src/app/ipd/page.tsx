'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import {
  BedDouble,
  Plus,
  UserCheck,
  CheckCircle,
  X,
  FileText,
  Activity,
  LogOut,
  RefreshCw,
} from 'lucide-react';

export default function IpdPage() {
  const [admissions, setAdmissions] = useState<any[]>([]);
  const [wards, setWards] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Admission Modal
  const [showAdmissionModal, setShowAdmissionModal] = useState(false);
  const [patients, setPatients] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [selectedBedId, setSelectedBedId] = useState('');
  const [selectedWardId, setSelectedWardId] = useState('');
  const [admissionReason, setAdmissionReason] = useState('');
  const [attendantName, setAttendantName] = useState('');
  const [attendantPhone, setAttendantPhone] = useState('');
  const [diagnosis, setDiagnosis] = useState('');

  // Discharge Summary Modal
  const [showDischargeModal, setShowDischargeModal] = useState(false);
  const [activeAdmission, setActiveAdmission] = useState<any>(null);
  const [dischargeForm, setDischargeForm] = useState({
    finalDiagnosis: 'Acute Asthma Exacerbation - Resolved',
    treatmentSummary: 'Patient responded well to IV corticosteroids and nebulization. Stable vitals.',
    dischargeCondition: 'Stable',
    followUpDate: '',
    restrictions: 'Avoid dust & smoking environments.',
  });

  const fetchIpd = () => {
    setLoading(true);
    Promise.all([
      fetch('/api/ipd').then((r) => r.json()),
      fetch('/api/patients').then((r) => r.json()),
      fetch('/api/opd').then((r) => r.json()),
    ]).then(([ipdData, patientData, opdData]) => {
      setAdmissions(ipdData.admissions || []);
      setWards(ipdData.wards || []);
      setPatients(patientData.patients || []);
      setDoctors(opdData.doctors || []);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchIpd();
  }, []);

  const handleCreateAdmission = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/ipd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientId: selectedPatientId,
          wardId: selectedWardId,
          bedId: selectedBedId,
          doctorId: selectedDoctorId,
          admissionReason,
          attendantName,
          attendantPhone,
          diagnosis,
        }),
      });
      if (res.ok) {
        setShowAdmissionModal(false);
        fetchIpd();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDischarge = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/ipd/discharge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ipdAdmissionId: activeAdmission.id,
          patientId: activeAdmission.patientId,
          doctorId: activeAdmission.doctorId,
          admissionDiagnosis: activeAdmission.diagnosis,
          ...dischargeForm,
        }),
      });
      if (res.ok) {
        setShowDischargeModal(false);
        fetchIpd();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const statusBadge = (status: string) => {
    switch (status) {
      case 'AVAILABLE': return 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30';
      case 'OCCUPIED': return 'bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30';
      case 'CLEANING': return 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30';
      case 'RESERVED': return 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30';
      default: return 'bg-slate-200 text-slate-700';
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
              <BedDouble className="w-5 h-5 text-purple-500" />
              IPD Inpatient & Visual Bed Management System
            </h1>
            <p className="text-xs text-muted-foreground">
              Monitor ward occupancy, bed assignments, nursing care, MAR records, and discharge summaries.
            </p>
          </div>
          <button
            onClick={() => {
              if (patients.length > 0) setSelectedPatientId(patients[0].id);
              if (doctors.length > 0) setSelectedDoctorId(doctors[0].id);
              setShowAdmissionModal(true);
            }}
            className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-lg shadow-purple-500/20 transition self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>New IPD Admission</span>
          </button>
        </div>

        {/* Section 1: Visual Bed Grid Matrix */}
        <div className="bg-card border border-border p-5 rounded-2xl shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <BedDouble className="w-4 h-4 text-purple-500" />
              Visual Hospital Bed Grid Matrix
            </h3>
            <div className="flex items-center gap-2 text-[11px] font-semibold">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Available</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Occupied</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Cleaning</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {wards.map((w) => (
              <div key={w.id} className="p-4 rounded-xl bg-muted/30 border border-border space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-foreground">{w.name}</span>
                  <span className="text-[10px] bg-muted px-2 py-0.5 rounded font-mono text-muted-foreground">
                    {w.floor} • {w.building}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {w.rooms?.flatMap((r: any) =>
                    r.beds?.map((b: any) => (
                      <div
                        key={b.id}
                        className={`p-2 rounded-xl border text-center text-xs transition ${statusBadge(b.status)}`}
                      >
                        <div className="font-mono font-extrabold">{b.bedNumber}</div>
                        <div className="text-[9px] uppercase font-bold mt-0.5">{b.status}</div>
                        {b.patient && (
                          <div className="text-[10px] font-semibold truncate mt-1 text-foreground">
                            {b.patient.name}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Active IPD Admissions Table */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <span className="text-xs font-bold text-foreground">Active IPD Admissions ({admissions.length})</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Patient (UHID)</th>
                  <th className="py-3 px-4">Ward & Bed</th>
                  <th className="py-3 px-4">Admitting Doctor</th>
                  <th className="py-3 px-4">Admission Reason</th>
                  <th className="py-3 px-4">Attendant Info</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {admissions.map((adm) => (
                  <tr key={adm.id} className="hover:bg-muted/40 transition">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-foreground">{adm.patient?.name}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">{adm.patient?.uhid}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-purple-600 dark:text-purple-400 font-mono">
                        {adm.ward?.name} - {adm.bed?.bedNumber}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-foreground">{adm.doctor?.user?.name}</td>
                    <td className="py-3 px-4 text-muted-foreground">{adm.admissionReason}</td>
                    <td className="py-3 px-4 text-foreground">{adm.attendantName} ({adm.attendantPhone})</td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        adm.status === 'ADMITTED'
                          ? 'bg-purple-500/15 text-purple-600 dark:text-purple-400'
                          : 'bg-emerald-500/15 text-emerald-600'
                      }`}>
                        {adm.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {adm.status === 'ADMITTED' ? (
                        <button
                          onClick={() => {
                            setActiveAdmission(adm);
                            setShowDischargeModal(true);
                          }}
                          className="bg-amber-600 hover:bg-amber-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 shadow"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Generate Discharge</span>
                        </button>
                      ) : (
                        <span className="text-emerald-500 font-semibold text-[11px]">Discharged</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal 1: New IPD Admission */}
        {showAdmissionModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-base font-bold text-foreground">New Inpatient Admission</h3>
                <button onClick={() => setShowAdmissionModal(false)} className="text-muted-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateAdmission} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Select Patient *</label>
                  <select
                    value={selectedPatientId}
                    onChange={(e) => setSelectedPatientId(e.target.value)}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  >
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>{p.name} ({p.uhid})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Admitting Doctor *</label>
                  <select
                    value={selectedDoctorId}
                    onChange={(e) => setSelectedDoctorId(e.target.value)}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  >
                    {doctors.map((d) => (
                      <option key={d.id} value={d.id}>{d.user?.name} ({d.department?.name})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Assign Ward & Available Bed *</label>
                  <select
                    onChange={(e) => {
                      const [bId, wId] = e.target.value.split('|');
                      setSelectedBedId(bId);
                      setSelectedWardId(wId);
                    }}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl font-mono"
                  >
                    <option value="">-- Select Available Bed --</option>
                    {wards.flatMap((w) =>
                      w.rooms?.flatMap((r: any) =>
                        r.beds
                          ?.filter((b: any) => b.status === 'AVAILABLE')
                          .map((b: any) => (
                            <option key={b.id} value={`${b.id}|${w.id}`}>
                              {w.name} - Bed {b.bedNumber} ({r.roomType})
                            </option>
                          ))
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Admission Reason & Diagnosis</label>
                  <textarea
                    required
                    rows={2}
                    value={admissionReason}
                    onChange={(e) => {
                      setAdmissionReason(e.target.value);
                      setDiagnosis(e.target.value);
                    }}
                    placeholder="Reason for inpatient admission..."
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Attendant Name</label>
                    <input
                      type="text"
                      required
                      value={attendantName}
                      onChange={(e) => setAttendantName(e.target.value)}
                      placeholder="Attendant Name"
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Attendant Phone</label>
                    <input
                      type="text"
                      required
                      value={attendantPhone}
                      onChange={(e) => setAttendantPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-border">
                  <button
                    type="submit"
                    className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-2 rounded-xl font-semibold"
                  >
                    Admit Patient to Bed
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal 2: Discharge Summary Generator */}
        {showDischargeModal && activeAdmission && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-base font-bold text-foreground">Discharge Summary & Bed Clearance</h3>
                <button onClick={() => setShowDischargeModal(false)} className="text-muted-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleDischarge} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Final Discharge Diagnosis</label>
                  <input
                    type="text"
                    required
                    value={dischargeForm.finalDiagnosis}
                    onChange={(e) => setDischargeForm({ ...dischargeForm, finalDiagnosis: e.target.value })}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl font-medium"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Treatment Summary & Clinical Course</label>
                  <textarea
                    rows={3}
                    required
                    value={dischargeForm.treatmentSummary}
                    onChange={(e) => setDischargeForm({ ...dischargeForm, treatmentSummary: e.target.value })}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Condition at Discharge</label>
                  <select
                    value={dischargeForm.dischargeCondition}
                    onChange={(e) => setDischargeForm({ ...dischargeForm, dischargeCondition: e.target.value })}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  >
                    <option value="Stable">Stable / Cured</option>
                    <option value="Improved">Improved</option>
                    <option value="Against Medical Advice">Discharged Against Medical Advice (LAMA)</option>
                  </select>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-border">
                  <button
                    type="submit"
                    className="bg-amber-600 hover:bg-amber-500 text-white px-5 py-2 rounded-xl font-semibold"
                  >
                    Generate Discharge & Release Bed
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
