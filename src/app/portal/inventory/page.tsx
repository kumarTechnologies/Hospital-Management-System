'use client';

import React, { useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import CategoryGuard from '@/components/auth/CategoryGuard';
import { Boxes, AlertTriangle, Plus, CheckCircle, Package } from 'lucide-react';

export default function InventoryPortalPage() {
  const [successMsg, setSuccessMsg] = useState('');

  const handleCreatePO = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('Purchase Order PO-2026-0091 successfully dispatched to Apex Pharma Suppliers!');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <CategoryGuard allowedRoles={['INVENTORY_MANAGER']} stallName="Inventory Category Portal">
      <AppLayout>
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-orange-950 via-slate-900 to-amber-950 p-6 rounded-3xl text-white shadow-xl flex items-center justify-between">
            <div>
              <span className="bg-orange-500/20 text-orange-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-orange-500/40 uppercase tracking-wider">
                Category Portal • Inventory Stall
              </span>
              <h1 className="text-xl font-bold tracking-tight mt-1 flex items-center gap-2">
                <Boxes className="w-6 h-6 text-orange-400" />
                Hospital Medical Inventory & Purchase Requisition Desk
              </h1>
              <p className="text-xs text-slate-300 mt-1">
                Monitor central stock ledgers, receive stock transfers, configure low-stock alerts, and raise supplier POs.
              </p>
            </div>
          </div>

          {successMsg && (
            <div className="p-4 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 rounded-2xl text-xs font-bold flex items-center gap-2">
              <CheckCircle className="w-5 h-5 shrink-0" />
              {successMsg}
            </div>
          )}

          {/* Stock Table */}
          <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
            <h2 className="text-xs font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
              <Package className="w-4 h-4 text-orange-500" />
              Central Medical Consumables Ledger
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted/50 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="py-2.5 px-3">Item Code</th>
                    <th className="py-2.5 px-3">Item Name</th>
                    <th className="py-2.5 px-3">Category</th>
                    <th className="py-2.5 px-3">Current Stock</th>
                    <th className="py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border font-mono">
                  <tr>
                    <td className="py-2.5 px-3">SUP-001</td>
                    <td className="py-2.5 px-3 font-sans font-bold text-foreground">Surgical Gloves (Size 7.5)</td>
                    <td className="py-2.5 px-3 font-sans text-muted-foreground">Surgical Supplies</td>
                    <td className="py-2.5 px-3 font-bold text-foreground">120 Boxes</td>
                    <td className="py-2.5 px-3 font-sans">
                      <span className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold px-2 py-0.5 rounded text-[10px]">
                        OPTIMAL
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="py-2.5 px-3">SUP-005</td>
                    <td className="py-2.5 px-3 font-sans font-bold text-foreground">Cotton Absorbent Roll 500g</td>
                    <td className="py-2.5 px-3 font-sans text-muted-foreground">Consumables</td>
                    <td className="py-2.5 px-3 font-bold text-amber-500">60 Rolls</td>
                    <td className="py-2.5 px-3 font-sans">
                      <span className="bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold px-2 py-0.5 rounded text-[10px]">
                        REORDER ALERT
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <form onSubmit={handleCreatePO} className="pt-2 flex justify-end">
              <button
                type="submit"
                className="bg-orange-600 hover:bg-orange-500 text-white font-semibold px-5 py-2 rounded-xl text-xs flex items-center gap-2 shadow"
              >
                <Plus className="w-4 h-4" /> Raise Purchase Order for Low Stock
              </button>
            </form>
          </div>
        </div>
      </AppLayout>
    </CategoryGuard>
  );
}
