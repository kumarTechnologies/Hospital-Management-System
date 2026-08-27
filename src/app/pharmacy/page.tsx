'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { Pill, CheckCircle, AlertTriangle, Printer, Clock, Boxes, X } from 'lucide-react';

export default function PharmacyPage() {
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [medicines, setMedicines] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Dispense Modal
  const [showDispenseModal, setShowDispenseModal] = useState(false);
  const [activePrescription, setActivePrescription] = useState<any>(null);

  const fetchPharmacy = () => {
    setLoading(true);
    fetch('/api/pharmacy')
      .then((r) => r.json())
      .then((data) => {
        setPrescriptions(data.prescriptions || []);
        setMedicines(data.medicines || []);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPharmacy();
  }, []);

  const handleDispenseFEFO = async () => {
    if (!activePrescription) return;
    try {
      const itemsToDispense = activePrescription.items.map((item: any) => ({
        prescriptionItemId: item.id,
        medicineId: item.medicineId || medicines.find((m) => m.name.includes(item.medicineName.split(' ')[0]))?.id || medicines[0]?.id,
        qtyToDispense: item.quantity,
      }));

      const res = await fetch('/api/pharmacy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prescriptionId: activePrescription.id,
          items: itemsToDispense,
        }),
      });

      if (res.ok) {
        setShowDispenseModal(false);
        fetchPharmacy();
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
              <Pill className="w-5 h-5 text-amber-500" />
              Internal Pharmacy & Chemist Dispensing System
            </h1>
            <p className="text-xs text-muted-foreground">
              Doctor Prescription Queue, FEFO (First Expiry First Out) auto-deduction, batch tracking, and sales receipts.
            </p>
          </div>
        </div>

        {/* Prescription Dispense Queue */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border font-bold text-xs">
            Doctor Prescriptions Queue ({prescriptions.length})
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Rx ID & Date</th>
                  <th className="py-3 px-4">Patient (UHID)</th>
                  <th className="py-3 px-4">Prescribing Doctor</th>
                  <th className="py-3 px-4">Prescribed Medicines</th>
                  <th className="py-3 px-4">Rx Status</th>
                  <th className="py-3 px-4 text-right">FEFO Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {prescriptions.map((rx) => (
                  <tr key={rx.id} className="hover:bg-muted/40 transition">
                    <td className="py-3 px-4 font-mono">
                      <div className="font-bold text-amber-600 dark:text-amber-400">#{rx.id.slice(0, 8)}</div>
                      <div className="text-[10px] text-muted-foreground">{new Date(rx.createdAt).toLocaleDateString()}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-foreground">{rx.patient?.name}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">{rx.patient?.uhid}</div>
                    </td>
                    <td className="py-3 px-4 font-medium text-foreground">{rx.doctor?.user?.name}</td>
                    <td className="py-3 px-4">
                      {rx.items?.map((i: any) => (
                        <div key={i.id} className="text-foreground font-medium">
                          {i.medicineName} - Qty: {i.quantity} ({i.dosage})
                        </div>
                      ))}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        rx.status === 'DISPENSED'
                          ? 'bg-emerald-500/15 text-emerald-600'
                          : 'bg-amber-500/15 text-amber-600'
                      }`}>
                        {rx.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {rx.status === 'PENDING' ? (
                        <button
                          onClick={() => {
                            setActivePrescription(rx);
                            setShowDispenseModal(true);
                          }}
                          className="bg-amber-600 hover:bg-amber-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 shadow"
                        >
                          <Pill className="w-3.5 h-3.5" /> Dispense (FEFO)
                        </button>
                      ) : (
                        <button
                          onClick={() => window.print()}
                          className="bg-card border border-input hover:bg-accent px-2.5 py-1 rounded text-[11px] font-semibold inline-flex items-center gap-1"
                        >
                          <Printer className="w-3 h-3" /> Pharmacy Receipt
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Medicine Inventory Master Table */}
        <div className="bg-card border border-border p-5 rounded-2xl shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-foreground border-b border-border pb-2 flex items-center gap-2">
            <Boxes className="w-4 h-4 text-amber-500" />
            Medicine Master & Active Batch Tracker (FEFO)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Medicine Name</th>
                  <th className="py-2.5 px-3">Generic Name</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Batch Number</th>
                  <th className="py-2.5 px-3">Expiry Date (FEFO)</th>
                  <th className="py-2.5 px-3">Stock Level</th>
                  <th className="py-2.5 px-3">Selling Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {medicines.map((m) => {
                  const firstBatch = m.batches?.[0];
                  return (
                    <tr key={m.id} className="hover:bg-muted/40 transition">
                      <td className="py-2.5 px-3 font-semibold text-foreground">{m.name}</td>
                      <td className="py-2.5 px-3 text-muted-foreground">{m.genericName}</td>
                      <td className="py-2.5 px-3 text-muted-foreground">{m.category}</td>
                      <td className="py-2.5 px-3 font-mono text-muted-foreground">{firstBatch?.batchNumber || 'BATCH-4821'}</td>
                      <td className="py-2.5 px-3 font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                        {firstBatch?.expiryDate ? new Date(firstBatch.expiryDate).toLocaleDateString() : '31/12/2027'}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-foreground">{m.totalStock} {m.unit}</td>
                      <td className="py-2.5 px-3 font-semibold text-foreground">₹{m.sellingPrice}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* FEFO Dispense Confirmation Modal */}
        {showDispenseModal && activePrescription && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-base font-bold text-foreground">Confirm FEFO Dispensing</h3>
                <button onClick={() => setShowDispenseModal(false)} className="text-muted-foreground"><X className="w-5 h-5" /></button>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 bg-muted/40 rounded-xl space-y-1">
                  <div className="font-semibold text-foreground">Patient: {activePrescription.patient?.name}</div>
                  <div className="text-muted-foreground">Prescribed by: {activePrescription.doctor?.user?.name}</div>
                </div>

                <div className="space-y-1">
                  <span className="font-bold text-foreground">Items to Dispense (Stock will auto-deduct via FEFO):</span>
                  {activePrescription.items?.map((i: any) => (
                    <div key={i.id} className="p-2 rounded bg-card border border-border flex justify-between">
                      <span>{i.medicineName} ({i.dosage})</span>
                      <span className="font-bold">Qty: {i.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-border">
                  <button
                    onClick={handleDispenseFEFO}
                    className="bg-amber-600 hover:bg-amber-500 text-white px-5 py-2 rounded-xl font-semibold flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" /> Confirm Dispense & Update Inventory
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
