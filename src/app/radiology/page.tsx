'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { Scan, Plus, CheckCircle, Clock, Printer, X } from 'lucide-react';

export default function RadiologyPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [catalog, setCatalog] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Radiology Findings Modal
  const [showModal, setShowModal] = useState(false);
  const [activeOrder, setActiveOrder] = useState<any>(null);
  const [findings, setFindings] = useState('');
  const [reportSummary, setReportSummary] = useState('');

  const fetchRad = () => {
    setLoading(true);
    fetch('/api/radiology')
      .then((r) => r.json())
      .then((data) => {
        setOrders(data.orders || []);
        setCatalog(data.catalog || []);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchRad();
  }, []);

  const handleSaveFindings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/radiology', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'ENTER_FINDINGS',
          orderId: activeOrder.id,
          findings,
          reportSummary,
        }),
      });
      if (res.ok) {
        setShowModal(false);
        fetchRad();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Scan className="w-5 h-5 text-teal-500" />
              Radiology & Diagnostic Imaging Information System
            </h1>
            <p className="text-xs text-muted-foreground">
              Manage imaging scan orders (X-Ray, CT, MRI, Ultrasound, ECG), scheduling, radiologist findings, and report verification.
            </p>
          </div>
        </div>

        {/* Order Queue */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border font-bold text-xs">
            Radiology Scan Orders ({orders.length})
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Order ID & Date</th>
                  <th className="py-3 px-4">Patient (UHID)</th>
                  <th className="py-3 px-4">Exam Name</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Radiologist Findings</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-muted/40 transition">
                    <td className="py-3 px-4 font-mono font-bold text-teal-600 dark:text-teal-400">
                      #{o.id.slice(0, 8)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-foreground">{o.patient?.name}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">{o.patient?.uhid}</div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-foreground">{o.examName}</td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        o.status === 'VERIFIED'
                          ? 'bg-emerald-500/15 text-emerald-600'
                          : 'bg-amber-500/15 text-amber-600'
                      }`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{o.findings || 'Pending radiologist examination'}</td>
                    <td className="py-3 px-4 text-right">
                      {o.status === 'ORDERED' ? (
                        <button
                          onClick={() => {
                            setActiveOrder(o);
                            setFindings(o.findings || '');
                            setReportSummary(o.reportSummary || '');
                            setShowModal(true);
                          }}
                          className="bg-teal-600 hover:bg-teal-500 text-white px-3 py-1 rounded text-xs font-semibold"
                        >
                          Enter Findings
                        </button>
                      ) : (
                        <button
                          onClick={() => window.print()}
                          className="bg-card border border-input hover:bg-accent px-2.5 py-1 rounded text-[11px] font-semibold inline-flex items-center gap-1"
                        >
                          <Printer className="w-3 h-3" /> Print Scan Report
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal: Findings Form */}
        {showModal && activeOrder && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-base font-bold text-foreground">Radiologist Findings: {activeOrder.examName}</h3>
                <button onClick={() => setShowModal(false)} className="text-muted-foreground"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleSaveFindings} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Report Summary *</label>
                  <input
                    type="text"
                    required
                    value={reportSummary}
                    onChange={(e) => setReportSummary(e.target.value)}
                    placeholder="Both lung fields clear. Cardiac shadow normal."
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Detailed Findings & Impression *</label>
                  <textarea
                    required
                    rows={3}
                    value={findings}
                    onChange={(e) => setFindings(e.target.value)}
                    placeholder="Enter detailed radiological impression..."
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-border">
                  <button type="submit" className="bg-teal-600 hover:bg-teal-500 text-white px-4 py-2 rounded-xl font-semibold">
                    Verify & Release Radiology Report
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
