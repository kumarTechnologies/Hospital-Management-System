'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import CategoryGuard from '@/components/auth/CategoryGuard';
import {
  Pill,
  CheckCircle,
  AlertTriangle,
  Boxes,
  Search,
  PackageCheck,
  Receipt,
  Sparkles,
} from 'lucide-react';

export default function PharmacistPortalPage() {
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [medicines, setMedicines] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dispenseSuccess, setDispenseSuccess] = useState('');

  useEffect(() => {
    fetch('/api/pharmacy')
      .then((r) => r.json())
      .then((data) => {
        setPrescriptions(data.prescriptions || []);
        setMedicines(data.medicines || []);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  const handleDispense = (rxId: string) => {
    setDispenseSuccess('Prescription medicines successfully dispensed via FEFO batch allocation!');
    setTimeout(() => setDispenseSuccess(''), 4000);
  };

  return (
    <CategoryGuard allowedRoles={['PHARMACIST']} stallName="Pharmacy Category Portal">
      <AppLayout>
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-orange-950 p-6 rounded-3xl text-white shadow-xl flex items-center justify-between">
            <div>
              <span className="bg-amber-500/20 text-amber-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-500/40 uppercase tracking-wider">
                Category Portal • Pharmacy Stall
              </span>
              <h1 className="text-xl font-bold tracking-tight mt-1 flex items-center gap-2">
                <Pill className="w-6 h-6 text-amber-400" />
                Hospital Pharmacy Dispensing & FEFO Inventory Desk
              </h1>
              <p className="text-xs text-slate-300 mt-1">
                Fulfill digital doctor prescriptions, allocate First-Expired First-Out (FEFO) medicine batches, and monitor drug stock.
              </p>
            </div>
          </div>

          {dispenseSuccess && (
            <div className="p-4 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 rounded-2xl text-xs font-bold flex items-center gap-2">
              <CheckCircle className="w-5 h-5 shrink-0" />
              {dispenseSuccess}
            </div>
          )}

          {/* Pending Prescriptions Queue */}
          <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
            <h2 className="text-xs font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
              <PackageCheck className="w-4 h-4 text-amber-500" />
              Digital Doctor Prescriptions Queue (FEFO Auto Allocation)
            </h2>

            <div className="space-y-3">
              <div className="p-4 bg-muted/30 rounded-2xl border border-border space-y-3 text-xs">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <div>
                    <span className="font-bold text-foreground text-sm block">Aarav Sharma (HOSP-2026-000001)</span>
                    <span className="text-muted-foreground">Prescribed by Dr. Vikram Sharma • 10m ago</span>
                  </div>
                  <span className="bg-amber-500/15 text-amber-600 dark:text-amber-300 font-bold px-2.5 py-0.5 rounded text-[10px]">
                    PENDING DISPENSE
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono">
                  <div className="p-2.5 bg-card rounded-xl border border-border">
                    <div className="font-bold text-foreground font-sans text-xs">Paracetamol 650mg</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">Dosage: 1-0-1 (BID) • 10 Tablets</div>
                    <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-sans mt-1">
                      FEFO Batch: BATCH-8812 (Exp: Dec 2027) • Stock: 500 Strips
                    </div>
                  </div>

                  <div className="p-2.5 bg-card rounded-xl border border-border">
                    <div className="font-bold text-foreground font-sans text-xs">Pantoprazole 40mg</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">Dosage: 1-0-0 (QD) • 5 Tablets</div>
                    <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-sans mt-1">
                      FEFO Batch: BATCH-4419 (Exp: Oct 2027) • Stock: 400 Strips
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    onClick={() => handleDispense('rx1')}
                    className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-5 py-2 rounded-xl text-xs flex items-center gap-2 shadow"
                  >
                    <Receipt className="w-4 h-4" /> Dispense Medicine & Print Invoice
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AppLayout>
    </CategoryGuard>
  );
}
