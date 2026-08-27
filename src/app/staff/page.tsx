'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { Building2, Plus, ShieldCheck, Key, Copy, Check, RefreshCw, X, Sparkles, UserCheck } from 'lucide-react';
import { ROLE_LABELS } from '@/lib/constants';

export default function StaffPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // New Staff Modal State
  const [showModal, setShowModal] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Password Reset Modal State
  const [resetModalUser, setResetModalUser] = useState<any | null>(null);
  const [newPassInput, setNewPassInput] = useState('');
  const [resetSuccessMsg, setResetSuccessMsg] = useState('');

  // Selected Credential Card Modal State
  const [selectedCreds, setSelectedCreds] = useState<any | null>(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'DOCTOR',
    phone: '+91 98765 43210',
    departmentId: '',
    qualification: 'MBBS, MD',
    specialization: 'General Physician',
    roomNo: 'OPD-101',
    fee: '500',
  });

  const fetchUsers = () => {
    setLoading(true);
    fetch('/api/users')
      .then((r) => r.json())
      .then((data) => {
        setUsers(data.users || []);
        setDepartments(data.departments || []);
        if (data.departments?.length > 0 && !form.departmentId) {
          setForm((prev) => ({ ...prev, departmentId: data.departments[0].id }));
        }
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Helper to generate admin credentials
  const generateCredentials = () => {
    const rolePrefix = form.role.toLowerCase().split('_')[0];
    const nameClean = form.name.toLowerCase().replace(/[^a-z]/g, '') || 'staff';
    const randomDigits = Math.floor(100 + Math.random() * 900);
    const genEmail = `${rolePrefix}.${nameClean}${randomDigits}@auracare.com`;
    const genPassword = `${form.role.charAt(0).toUpperCase() + form.role.slice(1).toLowerCase().replace(/_/g, '')}#2026!`;

    setForm((prev) => ({
      ...prev,
      email: genEmail,
      password: genPassword,
    }));
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setShowModal(false);
        // Show newly generated credential card
        setSelectedCreds({
          name: form.name,
          email: form.email,
          password: form.password || 'password123',
          role: form.role,
          phone: form.phone,
        });
        fetchUsers();
      } else {
        alert(data.error || 'Failed to create user');
      }
    } catch (e: any) {
      console.error(e);
      alert(e.message || 'Server error creating staff account');
    }
  };

  const handleResetPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetModalUser || !newPassInput) return;

    try {
      const res = await fetch('/api/users/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: resetModalUser.id, newPassword: newPassInput }),
      });
      const data = await res.json();
      if (res.ok) {
        setResetSuccessMsg(`Password successfully updated for ${resetModalUser.name}`);
        setTimeout(() => {
          setResetModalUser(null);
          setNewPassInput('');
          setResetSuccessMsg('');
        }, 1500);
      } else {
        alert(data.error || 'Failed to reset password');
      }
    } catch (e: any) {
      console.error(e);
      alert(e.message);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Building2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              Staff Credentials & Portal Administration
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Admin Hospital Portal: Generate official credentials (email & password) for Doctors, Nurses, Pharmacists & Staff.
            </p>
          </div>
          <button
            onClick={() => {
              setShowModal(true);
              setForm({
                name: '',
                email: '',
                password: '',
                role: 'DOCTOR',
                phone: '+91 98765 43210',
                departmentId: departments[0]?.id || '',
                qualification: 'MBBS, MD',
                specialization: 'General Physician',
                roomNo: 'OPD-101',
                fee: '500',
              });
            }}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-lg shadow-purple-500/20 transition shrink-0"
          >
            <Plus className="w-4 h-4" /> Generate New Staff Credentials
          </button>
        </div>

        {/* Staff Table */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border flex items-center justify-between bg-muted/30">
            <div className="font-bold text-xs text-foreground flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-purple-500" />
              Hospital Staff Roster & Admin Credentials ({users.length} Active Accounts)
            </div>
            <span className="text-[10px] bg-purple-500/10 text-purple-600 dark:text-purple-300 font-bold px-2 py-0.5 rounded">
              Strict Admin Managed
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/60 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Staff Name</th>
                  <th className="py-3 px-4">Admin Email Login</th>
                  <th className="py-3 px-4">Assigned Category / Role</th>
                  <th className="py-3 px-4">Department / Room</th>
                  <th className="py-3 px-4 text-center">Credential Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {users.map((u) => {
                  const info = ROLE_LABELS[u.role] || { label: u.role, badge: 'bg-slate-200 text-slate-800' };
                  return (
                    <tr key={u.id} className="hover:bg-muted/40 transition">
                      <td className="py-3 px-4 font-semibold text-foreground">
                        <div>{u.name}</div>
                        <div className="text-[10px] text-muted-foreground font-mono">{u.phone || '+91 98765 43210'}</div>
                      </td>
                      <td className="py-3 px-4 font-mono text-foreground font-medium">{u.email}</td>
                      <td className="py-3 px-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${info.badge}`}>
                          {info.label}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {u.doctorProfile?.department?.name || u.staffProfile?.department?.name || 'General Hospital Dept'}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() =>
                              setSelectedCreds({
                                name: u.name,
                                email: u.email,
                                password: '•••••••• (Admin Managed)',
                                role: u.role,
                                phone: u.phone,
                              })
                            }
                            className="bg-teal-500/10 hover:bg-teal-500/20 text-teal-600 dark:text-teal-400 border border-teal-500/30 px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 transition"
                          >
                            <Key className="w-3 h-3" /> Card
                          </button>

                          <button
                            onClick={() => {
                              setResetModalUser(u);
                              setNewPassInput(`${u.role.charAt(0).toUpperCase() + u.role.slice(1).toLowerCase()}#2026!`);
                            }}
                            className="bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 transition"
                          >
                            <RefreshCw className="w-3 h-3" /> Reset Pass
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal: Generate New Staff Credentials */}
        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-500" />
                    Generate Admin Hospital Staff Credentials
                  </h3>
                  <p className="text-[11px] text-muted-foreground">
                    Create official login email and password for hospital category access.
                  </p>
                </div>
                <button onClick={() => setShowModal(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateUser} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Staff Member Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Rajesh Verma / Nurse Anjali Devi"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl text-foreground focus:ring-2 focus:ring-purple-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Category / Role *</label>
                    <select
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl font-semibold text-foreground outline-none"
                    >
                      {Object.keys(ROLE_LABELS).map((r) => (
                        <option key={r} value={r}>
                          {ROLE_LABELS[r].label} ({r})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Department *</label>
                    <select
                      value={form.departmentId}
                      onChange={(e) => setForm({ ...form, departmentId: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl text-foreground outline-none"
                    >
                      {departments.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Auto Generate Button */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={generateCredentials}
                    className="w-full bg-purple-500/10 hover:bg-purple-500/20 text-purple-600 dark:text-purple-300 border border-purple-500/30 py-2 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
                  >
                    <Sparkles className="w-4 h-4" /> ⚡ Auto-Generate Email & Secure Password
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Generated Staff Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="dr.sharma@auracare.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl font-mono text-foreground outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Generated Password *</label>
                    <input
                      type="text"
                      required
                      placeholder="Doctor#2026!"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl font-mono text-foreground outline-none"
                    />
                  </div>
                </div>

                {form.role === 'DOCTOR' && (
                  <div className="grid grid-cols-3 gap-2 bg-muted/30 p-2.5 rounded-xl border border-border">
                    <div>
                      <label className="block text-[10px] font-semibold text-muted-foreground">Qualification</label>
                      <input
                        type="text"
                        value={form.qualification}
                        onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                        className="w-full bg-muted/80 border border-input p-1.5 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-muted-foreground">Specialization</label>
                      <input
                        type="text"
                        value={form.specialization}
                        onChange={(e) => setForm({ ...form, specialization: e.target.value })}
                        className="w-full bg-muted/80 border border-input p-1.5 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-muted-foreground">Room No</label>
                      <input
                        type="text"
                        value={form.roomNo}
                        onChange={(e) => setForm({ ...form, roomNo: e.target.value })}
                        className="w-full bg-muted/80 border border-input p-1.5 rounded-lg text-xs"
                      />
                    </div>
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-3 border-t border-border">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 rounded-xl border border-border text-muted-foreground font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-2 rounded-xl font-semibold shadow"
                  >
                    Save & Issue Credentials
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: View / Copy Credential Card */}
        {selectedCreds && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-purple-500/30 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-600 dark:text-purple-300 flex items-center justify-center font-bold">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">Official Staff Credential Badge</h3>
                    <p className="text-[10px] text-teal-600 dark:text-teal-400 font-semibold">Generated by Admin Hospital</p>
                  </div>
                </div>
                <button onClick={() => setSelectedCreds(null)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-muted/40 p-4 rounded-2xl border border-border space-y-3 font-mono text-xs">
                <div>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-sans font-bold block">Staff Name</span>
                  <span className="text-foreground font-bold font-sans text-sm">{selectedCreds.name}</span>
                </div>

                <div>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-sans font-bold block">Category Stall Role</span>
                  <span className="inline-block bg-purple-500/15 text-purple-600 dark:text-purple-300 px-2 py-0.5 rounded font-sans font-bold text-xs mt-0.5">
                    {selectedCreds.role}
                  </span>
                </div>

                <div className="bg-card p-3 rounded-xl border border-border space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-muted-foreground font-sans block">Official Email Login:</span>
                      <span className="text-foreground font-bold">{selectedCreds.email}</span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(selectedCreds.email, 'email')}
                      className="p-1.5 rounded bg-muted hover:bg-accent text-muted-foreground transition"
                      title="Copy Email"
                    >
                      {copiedId === 'email' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="flex items-center justify-between border-t border-border/50 pt-2">
                    <div>
                      <span className="text-[10px] text-muted-foreground font-sans block">Generated Password:</span>
                      <span className="text-purple-600 dark:text-purple-300 font-bold">{selectedCreds.password}</span>
                    </div>
                    {selectedCreds.password !== '•••••••• (Admin Managed)' && (
                      <button
                        onClick={() => copyToClipboard(selectedCreds.password, 'pass')}
                        className="p-1.5 rounded bg-muted hover:bg-accent text-muted-foreground transition"
                        title="Copy Password"
                      >
                        {copiedId === 'pass' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedCreds(null)}
                  className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-2 rounded-xl text-xs font-semibold shadow"
                >
                  Close Badge Card
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal: Admin Password Reset */}
        {resetModalUser && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-amber-500/30 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                  <Key className="w-5 h-5 text-amber-500" />
                  Reset Staff Password (Admin)
                </h3>
                <button onClick={() => setResetModalUser(null)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {resetSuccessMsg && (
                <div className="p-3 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 rounded-xl text-xs font-semibold text-center">
                  {resetSuccessMsg}
                </div>
              )}

              <form onSubmit={handleResetPasswordSubmit} className="space-y-3 text-xs">
                <div>
                  <span className="text-muted-foreground block text-[11px]">Staff Account:</span>
                  <span className="font-bold text-foreground text-sm">{resetModalUser.name}</span>
                  <span className="text-muted-foreground font-mono text-[11px] block">{resetModalUser.email}</span>
                </div>

                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">New Generated Password *</label>
                  <input
                    type="text"
                    required
                    value={newPassInput}
                    onChange={(e) => setNewPassInput(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl font-mono text-foreground outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-border">
                  <button
                    type="button"
                    onClick={() => setResetModalUser(null)}
                    className="px-4 py-2 rounded-xl border border-border text-muted-foreground font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-amber-600 hover:bg-amber-500 text-white px-5 py-2 rounded-xl font-semibold shadow"
                  >
                    Confirm Reset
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
