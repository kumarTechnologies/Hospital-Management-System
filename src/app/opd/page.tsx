'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import {
  Stethoscope,
  Plus,
  Search,
  UserCheck,
  CheckCircle,
  FileText,
  X,
  Pill,
  FlaskConical,
  Scan,
  Activity,
} from 'lucide-react';
import { ICD10_MOCK_CODES } from '@/lib/constants';

export default function OpdPage() {
  const [visits, setVisits] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Visit Registration Modal
  const [showVisitModal, setShowVisitModal] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [selectedDeptId, setSelectedDeptId] = useState('');
  const [chiefComplaints, setChiefComplaints] = useState('');

  // Doctor Consultation Modal
  const [showConsultModal, setShowConsultModal] = useState(false);
  const [activeVisit, setActiveVisit] = useState<any>(null);
  const [consultForm, setConsultForm] = useState({
    bp: '120/80 mmHg',
    temp: '98.6',
    pulse: '76',
    respRate: '18',
    spo2: '98',
    weight: '70',
    height: '175',
    bmi: '22.8',
    chiefComplaint: '',
    hpi: '',
    pastHistory: '',
    familyHistory: '',
    examination: '',
    clinicalFindings: '',
    primaryDiagnosis: '',
    secondaryDiagnosis: '',
    icdCodes: 'I10',
    followUpDate: '',
    followUpNotes: 'Take medicines regularly. Drink warm water.',
  });

  const [prescribedMeds, setPrescribedMeds] = useState<any[]>([
    { medicineName: 'Paracetamol 650mg', dosage: '650mg', frequency: '1-0-1 (BID)', route: 'Oral', duration: '5 Days', instructions: 'After meals', quantity: 10 },
  ]);

  const [labCatalogs, setLabCatalogs] = useState<any[]>([]);
  const [selectedLabIds, setSelectedLabIds] = useState<string[]>([]);
  const [radCatalogs, setRadCatalogs] = useState<any[]>([]);
  const [selectedRadIds, setSelectedRadIds] = useState<string[]>([]);

  const fetchOpd = () => {
    setLoading(true);
    Promise.all([
      fetch('/api/opd').then((r) => r.json()),
      fetch('/api/patients').then((r) => r.json()),
      fetch('/api/lab').then((r) => r.json()),
      fetch('/api/radiology').then((r) => r.json()),
    ]).then(([opdData, patientData, labData, radData]) => {
      setVisits(opdData.visits || []);
      setDoctors(opdData.doctors || []);
      setDepartments(opdData.departments || []);
      setPatients(patientData.patients || []);
      setLabCatalogs(labData.catalog || []);
      setRadCatalogs(radData.catalog || []);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchOpd();
  }, []);

  const handleRegisterVisit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/opd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientId: selectedPatientId,
          doctorId: selectedDoctorId,
          departmentId: selectedDeptId,
          chiefComplaints,
        }),
      });
      if (res.ok) {
        setShowVisitModal(false);
        fetchOpd();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const openConsultation = (visit: any) => {
    setActiveVisit(visit);
    setConsultForm((prev) => ({
      ...prev,
      chiefComplaint: visit.chiefComplaints || 'Fever and body aches',
      primaryDiagnosis: 'Acute Upper Respiratory Infection',
    }));
    setShowConsultModal(true);
  };

  const handleSubmitConsultation = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/opd/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          opdVisitId: activeVisit.id,
          patientId: activeVisit.patientId,
          doctorId: activeVisit.doctorId,
          ...consultForm,
          medicines: prescribedMeds,
          labTestIds: selectedLabIds,
          radiologyExamIds: selectedRadIds,
        }),
      });
      if (res.ok) {
        setShowConsultModal(false);
        fetchOpd();
      }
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
              <Stethoscope className="w-5 h-5 text-blue-500" />
              OPD Outpatient & Clinical Consultation Queue
            </h1>
            <p className="text-xs text-muted-foreground">
              Manage reception visit check-in, doctor queues, and clinical EMR diagnosis & prescriptions.
            </p>
          </div>
          <button
            onClick={() => {
              if (patients.length > 0) setSelectedPatientId(patients[0].id);
              if (doctors.length > 0) {
                setSelectedDoctorId(doctors[0].id);
                setSelectedDeptId(doctors[0].departmentId);
              }
              setShowVisitModal(true);
            }}
            className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-500/20 transition self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Create New OPD Visit Token</span>
          </button>
        </div>

        {/* Visit Table */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <span className="text-xs font-bold text-foreground">Today's OPD Queue ({visits.length} Visits)</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Token #</th>
                  <th className="py-3 px-4">Patient (UHID)</th>
                  <th className="py-3 px-4">Department & Doctor</th>
                  <th className="py-3 px-4">Chief Complaints</th>
                  <th className="py-3 px-4">Visit Status</th>
                  <th className="py-3 px-4 text-right">Consultation Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {visits.map((v) => (
                  <tr key={v.id} className="hover:bg-muted/40 transition">
                    <td className="py-3 px-4 font-bold text-blue-600 dark:text-blue-400 font-mono">
                      #{v.tokenNo}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-foreground">{v.patient?.name}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">{v.patient?.uhid}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-foreground">{v.doctor?.user?.name}</div>
                      <div className="text-[10px] text-muted-foreground">{v.doctor?.department?.name}</div>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{v.chiefComplaints || 'General Consultation'}</td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        v.status === 'COMPLETED'
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                      }`}>
                        {v.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {v.status === 'COMPLETED' ? (
                        <span className="text-[11px] text-emerald-500 font-semibold flex items-center justify-end gap-1">
                          <CheckCircle className="w-3.5 h-3.5" />
                          Consulted
                        </span>
                      ) : (
                        <button
                          onClick={() => openConsultation(v)}
                          className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 shadow transition"
                        >
                          <Stethoscope className="w-3.5 h-3.5" />
                          <span>Start Doctor Consultation</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal 1: Register OPD Visit */}
        {showVisitModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-base font-bold text-foreground">OPD Visit Token Check-In</h3>
                <button onClick={() => setShowVisitModal(false)} className="text-muted-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleRegisterVisit} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Select Patient *</label>
                  <select
                    value={selectedPatientId}
                    onChange={(e) => setSelectedPatientId(e.target.value)}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  >
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.uhid})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Attending Doctor *</label>
                  <select
                    value={selectedDoctorId}
                    onChange={(e) => {
                      setSelectedDoctorId(e.target.value);
                      const doc = doctors.find((d) => d.id === e.target.value);
                      if (doc) setSelectedDeptId(doc.departmentId);
                    }}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  >
                    {doctors.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.user?.name} ({d.department?.name}) - Fee: ₹{d.consultationFee}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Chief Complaints</label>
                  <textarea
                    rows={2}
                    value={chiefComplaints}
                    onChange={(e) => setChiefComplaints(e.target.value)}
                    placeholder="Patient complaints (e.g. Fever, Cough...)"
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl font-semibold"
                  >
                    Generate OPD Token
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal 2: Clinical Doctor Consultation Form */}
        {showConsultModal && activeVisit && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-card border border-border rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                    <Stethoscope className="w-5 h-5 text-blue-500" />
                    Doctor EMR Consultation: {activeVisit.patient?.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    UHID: <span className="font-mono">{activeVisit.patient?.uhid}</span> • Age: {activeVisit.patient?.age} • Gender: {activeVisit.patient?.gender}
                  </p>
                </div>
                <button onClick={() => setShowConsultModal(false)} className="text-muted-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitConsultation} className="space-y-6 text-xs">
                {/* Section 1: Patient Vitals */}
                <div className="space-y-2">
                  <h4 className="font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <Activity className="w-4 h-4" />
                    1. Patient Vitals
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-muted/40 p-3 rounded-xl border border-border">
                    <div>
                      <label className="text-[10px] text-muted-foreground font-semibold">Blood Pressure</label>
                      <input
                        type="text"
                        value={consultForm.bp}
                        onChange={(e) => setConsultForm({ ...consultForm, bp: e.target.value })}
                        className="w-full bg-card border border-input p-1.5 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-muted-foreground font-semibold">Temp (°F)</label>
                      <input
                        type="text"
                        value={consultForm.temp}
                        onChange={(e) => setConsultForm({ ...consultForm, temp: e.target.value })}
                        className="w-full bg-card border border-input p-1.5 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-muted-foreground font-semibold">Pulse (BPM)</label>
                      <input
                        type="text"
                        value={consultForm.pulse}
                        onChange={(e) => setConsultForm({ ...consultForm, pulse: e.target.value })}
                        className="w-full bg-card border border-input p-1.5 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-muted-foreground font-semibold">SpO2 (%)</label>
                      <input
                        type="text"
                        value={consultForm.spo2}
                        onChange={(e) => setConsultForm({ ...consultForm, spo2: e.target.value })}
                        className="w-full bg-card border border-input p-1.5 rounded-lg"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2: Clinical Findings & ICD Diagnosis */}
                <div className="space-y-2">
                  <h4 className="font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider text-[11px]">
                    2. Diagnosis & Clinical Assessment
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-muted-foreground mb-1">Primary Diagnosis *</label>
                      <input
                        type="text"
                        required
                        value={consultForm.primaryDiagnosis}
                        onChange={(e) => setConsultForm({ ...consultForm, primaryDiagnosis: e.target.value })}
                        className="w-full bg-muted/60 border border-input p-2 rounded-xl font-medium"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-muted-foreground mb-1">ICD-10 Code Tag</label>
                      <select
                        value={consultForm.icdCodes}
                        onChange={(e) => setConsultForm({ ...consultForm, icdCodes: e.target.value })}
                        className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                      >
                        {ICD10_MOCK_CODES.map((icd) => (
                          <option key={icd.code} value={icd.code}>
                            {icd.code} - {icd.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Clinical Findings & Examination</label>
                    <textarea
                      rows={2}
                      value={consultForm.clinicalFindings}
                      onChange={(e) => setConsultForm({ ...consultForm, clinicalFindings: e.target.value })}
                      placeholder="Chest clear, S1 S2 normal, P/A soft..."
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                </div>

                {/* Section 3: Digital Prescription Builder */}
                <div className="space-y-2">
                  <h4 className="font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <Pill className="w-4 h-4" />
                    3. Digital Rx Prescription
                  </h4>
                  <div className="space-y-2">
                    {prescribedMeds.map((med, idx) => (
                      <div key={idx} className="grid grid-cols-1 sm:grid-cols-6 gap-2 p-2.5 bg-muted/40 rounded-xl border border-border items-center">
                        <input
                          type="text"
                          placeholder="Medicine Name"
                          value={med.medicineName}
                          onChange={(e) => {
                            const updated = [...prescribedMeds];
                            updated[idx].medicineName = e.target.value;
                            setPrescribedMeds(updated);
                          }}
                          className="sm:col-span-2 bg-card border border-input p-1.5 rounded-lg"
                        />
                        <input
                          type="text"
                          placeholder="Dosage (500mg)"
                          value={med.dosage}
                          onChange={(e) => {
                            const updated = [...prescribedMeds];
                            updated[idx].dosage = e.target.value;
                            setPrescribedMeds(updated);
                          }}
                          className="bg-card border border-input p-1.5 rounded-lg"
                        />
                        <input
                          type="text"
                          placeholder="Frequency (1-0-1)"
                          value={med.frequency}
                          onChange={(e) => {
                            const updated = [...prescribedMeds];
                            updated[idx].frequency = e.target.value;
                            setPrescribedMeds(updated);
                          }}
                          className="bg-card border border-input p-1.5 rounded-lg"
                        />
                        <input
                          type="text"
                          placeholder="Duration (5 Days)"
                          value={med.duration}
                          onChange={(e) => {
                            const updated = [...prescribedMeds];
                            updated[idx].duration = e.target.value;
                            setPrescribedMeds(updated);
                          }}
                          className="bg-card border border-input p-1.5 rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => setPrescribedMeds(prescribedMeds.filter((_, i) => i !== idx))}
                          className="text-red-500 text-xs hover:underline text-right"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => setPrescribedMeds([...prescribedMeds, { medicineName: '', dosage: '500mg', frequency: '1-0-1', duration: '5 Days', quantity: 10 }])}
                      className="text-teal-600 dark:text-teal-400 font-semibold hover:underline text-xs flex items-center gap-1"
                    >
                      + Add Another Medicine
                    </button>
                  </div>
                </div>

                {/* Section 4: Lab & Radiology Orders */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider text-[11px] mb-1 flex items-center gap-1">
                      <FlaskConical className="w-3.5 h-3.5" /> Order Lab Tests
                    </h4>
                    <div className="space-y-1 max-h-36 overflow-y-auto bg-muted/30 p-2 rounded-xl border border-border">
                      {labCatalogs.map((l) => (
                        <label key={l.id} className="flex items-center gap-2 hover:bg-muted p-1 rounded cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedLabIds.includes(l.id)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedLabIds([...selectedLabIds, l.id]);
                              else setSelectedLabIds(selectedLabIds.filter((id) => id !== l.id));
                            }}
                          />
                          <span>{l.testName} (₹{l.price})</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider text-[11px] mb-1 flex items-center gap-1">
                      <Scan className="w-3.5 h-3.5" /> Order Radiology Scans
                    </h4>
                    <div className="space-y-1 max-h-36 overflow-y-auto bg-muted/30 p-2 rounded-xl border border-border">
                      {radCatalogs.map((r) => (
                        <label key={r.id} className="flex items-center gap-2 hover:bg-muted p-1 rounded cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedRadIds.includes(r.id)}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedRadIds([...selectedRadIds, r.id]);
                              else setSelectedRadIds(selectedRadIds.filter((id) => id !== r.id));
                            }}
                          />
                          <span>{r.examName} (₹{r.price})</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-border">
                  <button
                    type="button"
                    onClick={() => setShowConsultModal(false)}
                    className="px-4 py-2 rounded-xl border border-input text-muted-foreground"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-xl font-semibold flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Complete Consultation & Dispatch Rx</span>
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
