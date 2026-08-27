'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { Receipt, Plus, DollarSign, Printer, CheckCircle, X, CreditCard } from 'lucide-react';

export default function BillingPage() {
  const [invoices, setInvoices] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // New Invoice Modal
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [invoiceItems, setInvoiceItems] = useState<any[]>([
    { serviceType: 'OPD', description: 'Consultation Fee (General Medicine)', quantity: 1, unitPrice: '500' },
  ]);
  const [discountAmount, setDiscountAmount] = useState('0');

  // Payment Recording Modal
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [activeInvoice, setActiveInvoice] = useState<any>(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [transactionRef, setTransactionRef] = useState('');

  const fetchBilling = () => {
    setLoading(true);
    Promise.all([
      fetch('/api/billing').then((r) => r.json()),
      fetch('/api/patients').then((r) => r.json()),
    ]).then(([billData, patData]) => {
      setInvoices(billData.invoices || []);
      setPatients(patData.patients || []);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchBilling();
  }, []);

  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/billing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'CREATE_INVOICE',
          patientId: selectedPatientId,
          items: invoiceItems,
          discountAmount,
        }),
      });
      if (res.ok) {
        setShowInvoiceModal(false);
        fetchBilling();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleRecordPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/billing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'RECORD_PAYMENT',
          invoiceId: activeInvoice.id,
          amount: paymentAmount,
          paymentMethod,
          transactionRef,
        }),
      });
      if (res.ok) {
        setShowPaymentModal(false);
        fetchBilling();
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
              <Receipt className="w-5 h-5 text-green-500" />
              Centralized Billing, Invoicing & Cashier Collection
            </h1>
            <p className="text-xs text-muted-foreground">
              Itemized billing for OPD, IPD room stay, Doctor fees, Laboratory, Radiology, Pharmacy, multi-mode payments (Cash, Card, UPI, Insurance), and printable receipts.
            </p>
          </div>
          <button
            onClick={() => {
              if (patients.length > 0) setSelectedPatientId(patients[0].id);
              setShowInvoiceModal(true);
            }}
            className="bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-lg shadow-green-500/20 transition"
          >
            <Plus className="w-4 h-4" /> Create New Bill Invoice
          </button>
        </div>

        {/* Invoice List */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border font-bold text-xs">
            Billing Invoices ({invoices.length})
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Invoice # & Date</th>
                  <th className="py-3 px-4">Patient (UHID)</th>
                  <th className="py-3 px-4">Billable Services</th>
                  <th className="py-3 px-4">Total Amount</th>
                  <th className="py-3 px-4">Paid / Due Balance</th>
                  <th className="py-3 px-4">Payment Status</th>
                  <th className="py-3 px-4 text-right">Cashier Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-muted/40 transition">
                    <td className="py-3 px-4 font-mono font-bold text-green-600 dark:text-green-400">
                      {inv.invoiceNumber}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-foreground">{inv.patient?.name}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">{inv.patient?.uhid}</div>
                    </td>
                    <td className="py-3 px-4">
                      {inv.items?.map((i: any) => (
                        <div key={i.id} className="text-muted-foreground">
                          {i.description} (₹{i.totalPrice})
                        </div>
                      ))}
                    </td>
                    <td className="py-3 px-4 font-bold text-foreground">₹{inv.payableAmount}</td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-emerald-500">Paid: ₹{inv.paidAmount}</div>
                      <div className="text-red-500 font-bold">Due: ₹{inv.dueAmount}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        inv.status === 'PAID'
                          ? 'bg-emerald-500/15 text-emerald-600'
                          : 'bg-red-500/15 text-red-600'
                      }`}>
                        {inv.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-1">
                      {inv.dueAmount > 0 && (
                        <button
                          onClick={() => {
                            setActiveInvoice(inv);
                            setPaymentAmount(String(inv.dueAmount));
                            setShowPaymentModal(true);
                          }}
                          className="bg-green-600 hover:bg-green-500 text-white px-3 py-1 rounded text-xs font-semibold inline-flex items-center gap-1 shadow"
                        >
                          <CreditCard className="w-3.5 h-3.5" /> Record Payment
                        </button>
                      )}
                      <button
                        onClick={() => window.print()}
                        className="bg-card border border-input hover:bg-accent px-2.5 py-1 rounded text-[11px] font-semibold inline-flex items-center gap-1"
                      >
                        <Printer className="w-3 h-3" /> Receipt
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal 1: Create Invoice */}
        {showInvoiceModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-base font-bold text-foreground">Create Itemized Hospital Bill</h3>
                <button onClick={() => setShowInvoiceModal(false)} className="text-muted-foreground"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleCreateInvoice} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Select Patient *</label>
                  <select
                    value={selectedPatientId}
                    onChange={(e) => setSelectedPatientId(e.target.value)}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  >
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>{p.name} ({p.uhid})</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block font-semibold text-muted-foreground">Billable Items</label>
                  {invoiceItems.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-1 sm:grid-cols-4 gap-2 bg-muted/30 p-2.5 rounded-xl border border-border">
                      <select
                        value={item.serviceType}
                        onChange={(e) => {
                          const updated = [...invoiceItems];
                          updated[idx].serviceType = e.target.value;
                          setInvoiceItems(updated);
                        }}
                        className="bg-card border border-input p-1.5 rounded-lg"
                      >
                        <option value="OPD">OPD Consultation</option>
                        <option value="IPD_ROOM">IPD Room Charge</option>
                        <option value="LAB">Lab Test</option>
                        <option value="RADIOLOGY">Radiology</option>
                        <option value="PHARMACY">Pharmacy</option>
                      </select>
                      <input
                        type="text"
                        placeholder="Description"
                        value={item.description}
                        onChange={(e) => {
                          const updated = [...invoiceItems];
                          updated[idx].description = e.target.value;
                          setInvoiceItems(updated);
                        }}
                        className="sm:col-span-2 bg-card border border-input p-1.5 rounded-lg"
                      />
                      <input
                        type="number"
                        placeholder="Price"
                        value={item.unitPrice}
                        onChange={(e) => {
                          const updated = [...invoiceItems];
                          updated[idx].unitPrice = e.target.value;
                          setInvoiceItems(updated);
                        }}
                        className="bg-card border border-input p-1.5 rounded-lg"
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => setInvoiceItems([...invoiceItems, { serviceType: 'LAB', description: 'Complete Blood Count (CBC)', quantity: 1, unitPrice: '350' }])}
                    className="text-green-600 font-semibold text-xs hover:underline"
                  >
                    + Add Service Item
                  </button>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-border">
                  <button type="submit" className="bg-green-600 hover:bg-green-500 text-white px-5 py-2 rounded-xl font-semibold">
                    Generate Bill & Invoice
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal 2: Record Payment */}
        {showPaymentModal && activeInvoice && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-base font-bold text-foreground">Record Payment: {activeInvoice.invoiceNumber}</h3>
                <button onClick={() => setShowPaymentModal(false)} className="text-muted-foreground"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleRecordPayment} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Payment Amount (₹) *</label>
                  <input
                    type="number"
                    required
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl font-bold text-base text-green-600"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Payment Method *</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl font-semibold"
                  >
                    <option value="UPI">UPI (GPay / PhonePe / Paytm)</option>
                    <option value="CASH">Cash Payment</option>
                    <option value="CARD">Credit / Debit Card</option>
                    <option value="BANK_TRANSFER">Bank Transfer (NEFT/RTGS)</option>
                    <option value="INSURANCE">Insurance / TPA Coverage</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Transaction Ref / Cheque No</label>
                  <input
                    type="text"
                    value={transactionRef}
                    onChange={(e) => setTransactionRef(e.target.value)}
                    placeholder="UPI Transaction ID or Card Approval Code"
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-border">
                  <button type="submit" className="bg-green-600 hover:bg-green-500 text-white px-5 py-2 rounded-xl font-semibold">
                    Collect Payment & Print Receipt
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
