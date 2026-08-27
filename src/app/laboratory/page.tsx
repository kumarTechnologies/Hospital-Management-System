'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import {
  FlaskConical,
  Plus,
  CheckCircle,
  Clock,
  Printer,
  X,
  FileText,
} from 'lucide-react';

export default function LaboratoryPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [catalog, setCatalog] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Result Entry Modal
  const [showResultModal, setShowResultModal] = useState(false);
  const [activeResult, setActiveResult] = useState<any>(null);
  const [resultValue, setResultValue] = useState('');
  const [isAbnormal, setIsAbnormal] = useState(false);
  const [notes, setNotes] = useState('');

  const fetchLab = () => {
    setLoading(true);
    fetch('/api/lab')
      .then((r) => r.json())
      .then((data) => {
        setOrders(data.orders || []);
        setCatalog(data.catalog || []);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchLab();
  }, []);

  const handleCollectSample = async (orderId: string) => {
    try {
      const res = await fetch('/api/lab', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'COLLECT_SAMPLE', orderId }),
      });
      if (res.ok) fetchLab();
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveResult = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/lab', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'ENTER_RESULT',
          resultId: activeResult.id,
          resultValue,
          isAbnormal,
          notes,
        }),
      });
      if (res.ok) {
        setShowResultModal(false);
        fetchLab();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleVerifyOrder = async (orderId: string) => {
    try {
      const res = await fetch('/api/lab', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'VERIFY_ORDER', orderId }),
      });
      if (res.ok) fetchLab();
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
              <FlaskConical className="w-5 h-5 text-cyan-500" />
              Laboratory Information Management System (LIMS)
            </h1>
            <p className="text-xs text-muted-foreground">
              Manage test catalog, sample collection, result entry, reference ranges, and report verification.
            </p>
          </div>
        </div>

        {/* Section 1: Active Lab Orders Stream */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <span className="text-xs font-bold text-foreground">Active Lab Orders Queue ({orders.length})</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Order ID & Date</th>
                  <th className="py-3 px-4">Patient (UHID)</th>
                  <th className="py-3 px-4">Test Name & Category</th>
                  <th className="py-3 px-4">Sample Status</th>
                  <th className="py-3 px-4">Result Value</th>
                  <th className="py-3 px-4 text-right">Workflow Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-muted/40 transition">
                    <td className="py-3 px-4 font-mono">
                      <div className="font-bold text-cyan-600 dark:text-cyan-400">#{o.id.slice(0, 8)}</div>
                      <div className="text-[10px] text-muted-foreground">{new Date(o.createdAt).toLocaleDateString()}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-foreground">{o.patient?.name}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">{o.patient?.uhid}</div>
                    </td>
                    <td className="py-3 px-4">
                      {o.results?.map((r: any) => (
                        <div key={r.id} className="font-medium text-foreground">
                          {r.testName} <span className="text-[10px] text-muted-foreground">({r.labCatalog?.sampleType || 'Blood'})</span>
                        </div>
                      ))}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        o.status === 'VERIFIED'
                          ? 'bg-emerald-500/15 text-emerald-600'
                          : o.status === 'SAMPLE_COLLECTED'
                          ? 'bg-blue-500/15 text-blue-600'
                          : 'bg-amber-500/15 text-amber-600'
                      }`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {o.results?.map((r: any) => (
                        <div key={r.id} className="text-foreground">
                          <span className="font-semibold">{r.resultValue}</span>
                          <span className="text-[10px] text-muted-foreground block">Ref: {r.normalRange}</span>
                        </div>
                      ))}
                    </td>
                    <td className="py-3 px-4 text-right space-x-1">
                      {o.status === 'ORDERED' && (
                        <button
                          onClick={() => handleCollectSample(o.id)}
                          className="bg-blue-600 hover:bg-blue-500 text-white px-2.5 py-1 rounded text-[11px] font-semibold"
                        >
                          Collect Sample
                        </button>
                      )}
                      {o.status === 'SAMPLE_COLLECTED' && o.results?.[0] && (
                        <button
                          onClick={() => {
                            setActiveResult(o.results[0]);
                            setResultValue(o.results[0].resultValue || '');
                            setShowResultModal(true);
                          }}
                          className="bg-amber-600 hover:bg-amber-500 text-white px-2.5 py-1 rounded text-[11px] font-semibold"
                        >
                          Enter Result
                        </button>
                      )}
                      {o.status === 'RESULT_READY' && (
                        <button
                          onClick={() => handleVerifyOrder(o.id)}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1 rounded text-[11px] font-semibold"
                        >
                          Verify & Sign Report
                        </button>
                      )}
                      {o.status === 'VERIFIED' && (
                        <button
                          onClick={() => window.print()}
                          className="bg-card border border-input hover:bg-accent text-foreground px-2.5 py-1 rounded text-[11px] font-semibold inline-flex items-center gap-1"
                        >
                          <Printer className="w-3 h-3" />
                          <span>Print Report</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 2: Laboratory Master Test Catalog */}
        <div className="bg-card border border-border p-5 rounded-2xl shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-foreground border-b border-border pb-2">
            Laboratory Test Master Catalog ({catalog.length} Available Tests)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            {catalog.map((cat) => (
              <div key={cat.id} className="p-3 rounded-xl bg-muted/30 border border-border space-y-1">
                <div className="flex justify-between font-semibold text-foreground">
                  <span>{cat.testName}</span>
                  <span className="text-cyan-600 font-bold">₹{cat.price}</span>
                </div>
                <div className="text-[11px] text-muted-foreground">
                  Category: {cat.category} • Sample: {cat.sampleType}
                </div>
                <div className="text-[10px] font-mono text-muted-foreground">
                  Ref Range: {cat.normalRange} ({cat.unit})
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Result Entry Modal */}
        {showResultModal && activeResult && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-base font-bold text-foreground">Lab Result Entry: {activeResult.testName}</h3>
                <button onClick={() => setShowResultModal(false)} className="text-muted-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveResult} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Result Value *</label>
                  <input
                    type="text"
                    required
                    value={resultValue}
                    onChange={(e) => setResultValue(e.target.value)}
                    placeholder="Enter numerical or qualitative result..."
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl font-bold"
                  />
                  <span className="text-[10px] text-muted-foreground mt-0.5 block">
                    Normal Reference Range: {activeResult.normalRange} ({activeResult.unit})
                  </span>
                </div>

                <label className="flex items-center gap-2 font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isAbnormal}
                    onChange={(e) => setIsAbnormal(e.target.checked)}
                  />
                  <span className="text-amber-500 font-bold">Flag Result as Abnormal / Out of Range</span>
                </label>

                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Pathologist Remarks / Notes</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Microscopic examination findings..."
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-border">
                  <button
                    type="submit"
                    className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-xl font-semibold"
                  >
                    Save Lab Result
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
