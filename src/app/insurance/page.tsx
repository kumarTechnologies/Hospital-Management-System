'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { ShieldCheck, Plus, CheckCircle, Clock, X } from 'lucide-react';

export default function InsurancePage() {
  const [claims, setClaims] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchClaims = () => {
    setLoading(true);
    fetch('/api/insurance')
      .then((r) => r.json())
      .then((data) => setClaims(data.claims || []))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchClaims();
  }, []);

  const handleUpdateStatus = async (claimId: string, status: string, approvedAmount?: number) => {
    try {
      const res = await fetch('/api/insurance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'UPDATE_STATUS', claimId, status, approvedAmount }),
      });
      if (res.ok) fetchClaims();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-500" />
              Insurance & TPA Claims Lifecycle Management
            </h1>
            <p className="text-xs text-muted-foreground">
              Track cashless insurance claims, TPA approvals, policy pre-authorizations, and settlement status.
            </p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border font-bold text-xs">
            Insurance Claims Directory ({claims.length})
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Claim #</th>
                  <th className="py-3 px-4">Patient (UHID)</th>
                  <th className="py-3 px-4">Insurance Company & TPA</th>
                  <th className="py-3 px-4">Policy Number</th>
                  <th className="py-3 px-4">Claimed Amount</th>
                  <th className="py-3 px-4">Approved Amount</th>
                  <th className="py-3 px-4">Claim Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {claims.map((c) => (
                  <tr key={c.id} className="hover:bg-muted/40 transition">
                    <td className="py-3 px-4 font-mono font-bold text-indigo-600 dark:text-indigo-400">{c.claimNumber}</td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-foreground">{c.patient?.name}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">{c.patient?.uhid}</div>
                    </td>
                    <td className="py-3 px-4 text-foreground font-medium">{c.insuranceCompany}</td>
                    <td className="py-3 px-4 text-muted-foreground font-mono">{c.policyNumber}</td>
                    <td className="py-3 px-4 font-bold text-foreground">₹{c.claimedAmount}</td>
                    <td className="py-3 px-4 font-bold text-emerald-600">₹{c.approvedAmount || 0}</td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        c.status === 'APPROVED'
                          ? 'bg-emerald-500/15 text-emerald-600'
                          : 'bg-indigo-500/15 text-indigo-600'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-1">
                      {c.status !== 'APPROVED' && (
                        <button
                          onClick={() => handleUpdateStatus(c.id, 'APPROVED', c.claimedAmount)}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1 rounded text-[11px] font-semibold"
                        >
                          Approve Claim
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
