'use client';

import React, { useEffect, useState, use } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import Link from 'next/link';
import {
  User,
  Activity,
  FileText,
  Stethoscope,
  BedDouble,
  FlaskConical,
  Scan,
  Pill,
  Receipt,
  AlertTriangle,
  Printer,
  Calendar,
  Clock,
  CheckCircle,
} from 'lucide-react';

export default function PatientProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [patient, setPatient] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetch(`/api/patients/${resolvedParams.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.patient) setPatient(data.patient);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, [resolvedParams.id]);

  if (loading) {
    return (
      <AppLayout>
        <div className="h-64 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-teal-500 border-t-transparent animate-spin" />
        </div>
      </AppLayout>
    );
  }

  if (!patient) {
    return (
      <AppLayout>
        <div className="p-6 text-center text-muted-foreground">Patient record not found.</div>
      </AppLayout>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'medical_history', label: 'Medical History', icon: Activity },
    { id: 'opd', label: 'OPD Visits', icon: Stethoscope, count: patient.opdVisits?.length || 0 },
    { id: 'ipd', label: 'IPD Admissions', icon: BedDouble, count: patient.ipdAdmissions?.length || 0 },
    { id: 'lab', label: 'Laboratory', icon: FlaskConical, count: patient.labOrders?.length || 0 },
    { id: 'radiology', label: 'Radiology', icon: Scan, count: patient.radiologyOrders?.length || 0 },
    { id: 'pharmacy', label: 'Pharmacy', icon: Pill, count: patient.prescriptions?.length || 0 },
    { id: 'billing', label: 'Billing & Payments', icon: Receipt, count: patient.invoices?.length || 0 },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Patient Header Card */}
        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-teal-500/20 text-teal-700 dark:text-teal-300 font-bold text-xl flex items-center justify-center border border-teal-500/30">
              {patient.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-foreground">{patient.name}</h1>
                <span className="bg-teal-500/15 text-teal-600 dark:text-teal-400 text-xs font-mono font-bold px-2 py-0.5 rounded">
                  {patient.uhid}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                {patient.age} Yrs • {patient.gender} • Blood Group:{' '}
                <span className="font-bold text-red-500">{patient.bloodGroup || 'N/A'}</span> • Reg:{' '}
                <span className="font-mono">{patient.registrationNo}</span>
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Contact: <span className="font-mono">{patient.phone}</span> • Emergency:{' '}
                <span className="font-mono">{patient.emergencyPhone || 'N/A'}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="bg-card border border-input hover:bg-accent text-foreground px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 no-print"
            >
              <Printer className="w-4 h-4" />
              <span>Print Patient Slip</span>
            </button>
          </div>
        </div>

        {/* 8 Profile Tabs */}
        <div className="flex items-center gap-1 border-b border-border overflow-x-auto pb-1 no-print">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition shrink-0 ${
                  isActive
                    ? 'bg-teal-500 text-white shadow-md shadow-teal-500/20'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm min-h-[400px]">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-foreground border-b border-border pb-2">
                  Demographic & Identity Information
                </h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Guardian / Spouse:</span>
                    <span className="font-semibold">{patient.guardianName || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Marital Status:</span>
                    <span className="font-semibold">{patient.maritalStatus || 'Single'}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Occupation:</span>
                    <span className="font-semibold">{patient.occupation || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Identity Document:</span>
                    <span className="font-semibold">{patient.identityDocType} ({patient.identityDocNo})</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/50">
                    <span className="text-muted-foreground">Residential Address:</span>
                    <span className="font-semibold">{patient.address}, {patient.city}, {patient.state}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-bold text-foreground border-b border-border pb-2">
                  Allergies & Medical Alerts
                </h3>
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs space-y-1">
                  <div className="font-bold flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" />
                    Known Allergies
                  </div>
                  <p>{patient.allergies || 'No known drug allergies reported.'}</p>
                </div>

                <h3 className="text-sm font-bold text-foreground border-b border-border pb-2 pt-2">
                  Insurance & Policy Details
                </h3>
                <div className="p-3 rounded-xl bg-muted/50 border border-border text-xs space-y-1">
                  <div className="font-semibold text-foreground">
                    Provider: {patient.insuranceProvider || 'Self Paying Patient'}
                  </div>
                  <div className="text-muted-foreground font-mono">
                    Policy No: {patient.policyNo || 'N/A'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MEDICAL HISTORY */}
          {activeTab === 'medical_history' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-sm font-bold text-foreground border-b border-border pb-2">
                Chronic Illnesses & Pre-existing History
              </h3>
              <div className="p-4 rounded-xl bg-muted/40 border border-border">
                <p className="leading-relaxed">{patient.medicalHistory || 'No prior chronic medical history recorded.'}</p>
              </div>
            </div>
          )}

          {/* TAB 3: OPD HISTORY */}
          {activeTab === 'opd' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-foreground border-b border-border pb-2">
                OPD Consultations & Clinical Notes
              </h3>
              {patient.opdVisits?.length === 0 ? (
                <p className="text-xs text-muted-foreground">No previous OPD visits found.</p>
              ) : (
                <div className="space-y-3">
                  {patient.opdVisits.map((opd: any) => (
                    <div key={opd.id} className="p-4 rounded-xl border border-border bg-muted/20 text-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-teal-600 dark:text-teal-400">
                          {opd.doctor?.user?.name} ({opd.doctor?.department?.name})
                        </span>
                        <span className="text-muted-foreground">{new Date(opd.createdAt).toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="font-semibold">Chief Complaints:</span> {opd.chiefComplaints}
                      </div>
                      {opd.consultation && (
                        <div className="p-2.5 rounded-lg bg-card border border-border space-y-1">
                          <div>
                            <span className="font-semibold text-teal-600 dark:text-teal-400">Primary Diagnosis:</span>{' '}
                            {opd.consultation.primaryDiagnosis} ({opd.consultation.icdCodes || 'N/A'})
                          </div>
                          <div>
                            <span className="font-semibold">Clinical Findings:</span> {opd.consultation.clinicalFindings}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: IPD HISTORY */}
          {activeTab === 'ipd' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-foreground border-b border-border pb-2">
                Inpatient Admissions & Bed Assignments
              </h3>
              {patient.ipdAdmissions?.length === 0 ? (
                <p className="text-xs text-muted-foreground">No IPD admissions recorded.</p>
              ) : (
                <div className="space-y-3">
                  {patient.ipdAdmissions.map((adm: any) => (
                    <div key={adm.id} className="p-4 rounded-xl border border-border bg-muted/20 text-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-purple-600 dark:text-purple-400">
                          Ward: {adm.ward?.name} • Bed: {adm.bed?.bedNumber}
                        </span>
                        <span className="bg-purple-500/20 text-purple-600 font-bold px-2 py-0.5 rounded text-[10px]">
                          {adm.status}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold">Admission Reason:</span> {adm.admissionReason}
                      </div>
                      <div>
                        <span className="font-semibold">Admitting Doctor:</span> {adm.doctor?.user?.name}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: LABORATORY */}
          {activeTab === 'lab' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-foreground border-b border-border pb-2">
                Laboratory Diagnostic Orders & Reports
              </h3>
              {patient.labOrders?.length === 0 ? (
                <p className="text-xs text-muted-foreground">No lab test records.</p>
              ) : (
                <div className="space-y-3">
                  {patient.labOrders.map((lab: any) => (
                    <div key={lab.id} className="p-4 rounded-xl border border-border bg-muted/20 text-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-cyan-600 dark:text-cyan-400">
                          Lab Order #{lab.id.slice(0, 8)}
                        </span>
                        <span className="bg-cyan-500/20 text-cyan-600 font-bold px-2 py-0.5 rounded text-[10px]">
                          {lab.status}
                        </span>
                      </div>
                      <div className="space-y-1">
                        {lab.results.map((res: any) => (
                          <div key={res.id} className="p-2 rounded bg-card border border-border flex justify-between">
                            <span className="font-semibold">{res.testName}:</span>
                            <span>{res.resultValue} (Ref: {res.normalRange})</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 6: RADIOLOGY */}
          {activeTab === 'radiology' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-foreground border-b border-border pb-2">
                Radiology & Imaging Scans
              </h3>
              {patient.radiologyOrders?.length === 0 ? (
                <p className="text-xs text-muted-foreground">No radiology records.</p>
              ) : (
                <div className="space-y-3">
                  {patient.radiologyOrders.map((rad: any) => (
                    <div key={rad.id} className="p-4 rounded-xl border border-border bg-muted/20 text-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-teal-600">{rad.examName}</span>
                        <span className="bg-teal-500/20 text-teal-600 font-bold px-2 py-0.5 rounded text-[10px]">{rad.status}</span>
                      </div>
                      <div><span className="font-semibold">Findings:</span> {rad.findings || 'Pending'}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 7: PHARMACY */}
          {activeTab === 'pharmacy' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-foreground border-b border-border pb-2">
                Prescribed & Dispensed Medication History
              </h3>
              {patient.prescriptions?.length === 0 ? (
                <p className="text-xs text-muted-foreground">No prescriptions on record.</p>
              ) : (
                <div className="space-y-3">
                  {patient.prescriptions.map((rx: any) => (
                    <div key={rx.id} className="p-4 rounded-xl border border-border bg-muted/20 text-xs space-y-2">
                      <div className="flex justify-between font-bold">
                        <span>Dr. {rx.doctor?.user?.name}</span>
                        <span className="text-amber-500 font-mono">{rx.status}</span>
                      </div>
                      <div className="space-y-1">
                        {rx.items.map((i: any) => (
                          <div key={i.id} className="p-2 rounded bg-card border border-border flex justify-between">
                            <span className="font-semibold">{i.medicineName} ({i.dosage})</span>
                            <span>{i.frequency} • {i.duration}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 8: BILLING */}
          {activeTab === 'billing' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-foreground border-b border-border pb-2">
                Invoices & Payment Receipts
              </h3>
              {patient.invoices?.length === 0 ? (
                <p className="text-xs text-muted-foreground">No billing invoices found.</p>
              ) : (
                <div className="space-y-3">
                  {patient.invoices.map((inv: any) => (
                    <div key={inv.id} className="p-4 rounded-xl border border-border bg-muted/20 text-xs space-y-2">
                      <div className="flex justify-between font-bold">
                        <span className="font-mono">{inv.invoiceNumber}</span>
                        <span className="text-emerald-600 font-mono font-bold">₹{inv.payableAmount} ({inv.status})</span>
                      </div>
                      <div className="text-muted-foreground text-[11px]">
                        Paid: ₹{inv.paidAmount} • Due: ₹{inv.dueAmount}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </AppLayout>
  );
}
