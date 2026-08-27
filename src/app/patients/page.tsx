'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import Link from 'next/link';
import {
  Users,
  Search,
  Plus,
  UserCheck,
  FileText,
  Phone,
  Calendar,
  X,
  CheckCircle,
} from 'lucide-react';

export default function PatientsPage() {
  const [patients, setPatients] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    guardianName: '',
    dob: '',
    age: '35',
    gender: 'Male',
    bloodGroup: 'O+',
    phone: '',
    email: '',
    address: '',
    city: 'New Delhi',
    state: 'State Admin',
    emergencyContact: '',
    emergencyPhone: '',
    identityDocType: 'Aadhaar Card',
    identityDocNo: '',
    maritalStatus: 'Married',
    occupation: 'Engineer',
    insuranceProvider: 'Star Health Insurance',
    policyNo: '',
    allergies: 'None',
    medicalHistory: 'No prior conditions',
  });

  const fetchPatients = (q = '') => {
    setLoading(true);
    fetch(`/api/patients?q=${encodeURIComponent(q)}`)
      .then((res) => res.json())
      .then((data) => {
        setPatients(data.patients || []);
        setTotal(data.total || 0);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPatients(search);
  }, [search]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/patients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setShowModal(false);
        fetchPatients(search);
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Page Title & Register Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Users className="w-5 h-5 text-teal-500" />
              Patient Management Module
            </h1>
            <p className="text-xs text-muted-foreground">
              Centralized patient registry. Manage UHID records, demographics, and clinical history ({total} registered patients).
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-500 hover:to-teal-400 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-lg shadow-teal-500/20 transition self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Register New Patient</span>
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-card border border-border p-4 rounded-2xl shadow-sm flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by UHID (e.g. HOSP-2026-000001), Patient Name, Phone Number, Registration No..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-muted/50 border border-input pl-9 pr-4 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

        {/* Patient Table */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">UHID / Reg No</th>
                  <th className="py-3 px-4">Patient Name</th>
                  <th className="py-3 px-4">Age / Gender</th>
                  <th className="py-3 px-4">Blood Group</th>
                  <th className="py-3 px-4">Contact Phone</th>
                  <th className="py-3 px-4">Insurance Provider</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-muted-foreground">
                      <div className="w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                      Loading patient records...
                    </td>
                  </tr>
                ) : patients.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-muted-foreground">
                      No matching patient records found.
                    </td>
                  </tr>
                ) : (
                  patients.map((p) => (
                    <tr key={p.id} className="hover:bg-muted/40 transition">
                      <td className="py-3 px-4">
                        <div className="font-bold text-teal-600 dark:text-teal-400 font-mono">{p.uhid}</div>
                        <div className="text-[10px] text-muted-foreground font-mono">{p.registrationNo}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-foreground">{p.name}</div>
                        <div className="text-[10px] text-muted-foreground">{p.city}, {p.state}</div>
                      </td>
                      <td className="py-3 px-4 text-foreground">
                        {p.age} Yrs / {p.gender}
                      </td>
                      <td className="py-3 px-4">
                        <span className="bg-red-500/10 text-red-600 dark:text-red-400 font-bold px-2 py-0.5 rounded text-[10px]">
                          {p.bloodGroup || 'N/A'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-foreground font-mono">{p.phone}</td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {p.insuranceProvider ? (
                          <span className="bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium px-2 py-0.5 rounded text-[10px]">
                            {p.insuranceProvider}
                          </span>
                        ) : (
                          'Self Paying'
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Link
                          href={`/patients/${p.id}`}
                          className="bg-teal-500/10 hover:bg-teal-500/20 text-teal-600 dark:text-teal-400 px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>View Full EMR Profile</span>
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Patient Registration Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-teal-500" />
                  New Patient Registration Form
                </h3>
                <button onClick={() => setShowModal(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleRegister} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Chandra"
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Guardian / Spouse Name</label>
                    <input
                      type="text"
                      value={formData.guardianName}
                      onChange={(e) => setFormData({ ...formData, guardianName: e.target.value })}
                      placeholder="Father / Spouse Name"
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Age (Years) *</label>
                    <input
                      type="number"
                      required
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Gender *</label>
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Blood Group</label>
                    <select
                      value={formData.bloodGroup}
                      onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    >
                      {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((bg) => (
                        <option key={bg} value={bg}>{bg}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Phone Number *</label>
                    <input
                      type="text"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Emergency Contact Person</label>
                    <input
                      type="text"
                      value={formData.emergencyContact}
                      onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Emergency Phone</label>
                    <input
                      type="text"
                      value={formData.emergencyPhone}
                      onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Residential Address *</label>
                  <textarea
                    required
                    rows={2}
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Full residential street address..."
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Known Allergies</label>
                    <input
                      type="text"
                      value={formData.allergies}
                      onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                      placeholder="e.g. Penicillin, Latex, Dust"
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Insurance Provider</label>
                    <input
                      type="text"
                      value={formData.insuranceProvider}
                      onChange={(e) => setFormData({ ...formData, insuranceProvider: e.target.value })}
                      placeholder="Star Health / HDFC ERGO / None"
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-border">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 rounded-xl border border-input text-muted-foreground hover:bg-accent"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-teal-600 hover:bg-teal-500 text-white px-5 py-2 rounded-xl font-semibold flex items-center gap-1.5"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Generate UHID & Register</span>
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
