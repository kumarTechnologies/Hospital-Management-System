'use client';

import React, { useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import CategoryGuard from '@/components/auth/CategoryGuard';
import {
  Receipt,
  CheckCircle,
  CreditCard,
  Printer,
  ShieldCheck,
  DollarSign,
} from 'lucide-react';

export default function BillingPortalPage() {
  const [successMsg, setSuccessMsg] = useState('');

  const handleCollectPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('Payment of ₹1,250 successfully collected via UPI! Receipt REC-2026-000001 generated.');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <CategoryGuard allowedRoles={['BILLING_STAFF']} stallName="Billing & Cashier Category Portal">
      <AppLayout>
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-green-950 p-6 rounded-3xl text-white shadow-xl flex items-center justify-between">
            <div>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-500/40 uppercase tracking-wider">
                Category Portal • Billing Stall
              </span>
              <h1 className="text-xl font-bold tracking-tight mt-1 flex items-center gap-2">
                <Receipt className="w-6 h-6 text-emerald-400" />
                Hospital Billing Counter, Invoices & Payment Desk
              </h1>
              <p className="text-xs text-slate-300 mt-1">
                Collect payments (Cash/UPI/Card), generate itemized hospital invoices, print official receipts, and process insurance claims.
              </p>
            </div>
          </div>

          {successMsg && (
            <div className="p-4 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 rounded-2xl text-xs font-bold flex items-center gap-2">
              <CheckCircle className="w-5 h-5 shrink-0" />
              {successMsg}
            </div>
          )}

          {/* Payment Collection Counter */}
          <div className="bg-card border border-border rounded-2xl p-5 space-y-4 max-w-2xl mx-auto">
            <h2 className="text-xs font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
              <CreditCard className="w-4 h-4 text-emerald-500" />
              Process Patient Payment Receipt (INV-2026-000001)
            </h2>

            <form onSubmit={handleCollectPayment} className="space-y-4 text-xs">
              <div className="bg-muted/40 p-4 rounded-xl border border-border space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Patient Name:</span>
                  <span className="font-bold text-foreground">Aarav Sharma (HOSP-2026-000001)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">OPD Consultation Fee:</span>
                  <span className="font-mono text-foreground">₹500.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Lab Test (CBC):</span>
                  <span className="font-mono text-foreground">₹350.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">X-Ray Chest PA View:</span>
                  <span className="font-mono text-foreground">₹400.00</span>
                </div>
                <div className="flex justify-between border-t border-border pt-2 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  <span>Total Payable Amount:</span>
                  <span className="font-mono">₹1,250.00</span>
                </div>
              </div>

              <div>
                <label className="block font-bold text-muted-foreground mb-1">Select Payment Method</label>
                <select className="w-full bg-muted/60 border border-input p-2.5 rounded-xl font-semibold text-foreground outline-none">
                  <option value="UPI">UPI Digital Payment / QR Code</option>
                  <option value="CASH">Cash Counter</option>
                  <option value="CARD">Credit / Debit Card POS</option>
                  <option value="INSURANCE">Insurance TPA Settlement</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-2.5 rounded-xl shadow flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" /> Collect Payment & Print Receipt
                </button>
              </div>
            </form>
          </div>
        </div>
      </AppLayout>
    </CategoryGuard>
  );
}
