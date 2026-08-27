'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { Boxes, Plus, Truck, ArrowUpRight, ArrowDownRight, History, X } from 'lucide-react';

export default function InventoryPage() {
  const [items, setItems] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // New Item Modal
  const [showItemModal, setShowItemModal] = useState(false);
  const [itemForm, setItemForm] = useState({
    itemCode: 'SUP-006',
    name: 'Bandage Gauze Roll 10cm',
    category: 'Consumables',
    unit: 'Pack',
    minStockAlert: '20',
    initialStock: '100',
    location: 'Central Store - Shelf B',
  });

  const fetchInventory = () => {
    setLoading(true);
    Promise.all([
      fetch('/api/inventory').then((r) => r.json()),
      fetch('/api/suppliers').then((r) => r.json()),
    ]).then(([invData, supData]) => {
      setItems(invData.items || []);
      setTransactions(invData.transactions || []);
      setSuppliers(supData.suppliers || []);
      setPurchaseOrders(supData.purchaseOrders || []);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleCreateItem = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'CREATE_ITEM', ...itemForm }),
      });
      if (res.ok) {
        setShowItemModal(false);
        fetchInventory();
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
              <Boxes className="w-5 h-5 text-orange-500" />
              General Inventory, Medical Supplies & Supplier Management
            </h1>
            <p className="text-xs text-muted-foreground">
              Manage surgical supplies, PPE, consumables, suppliers, purchase orders, and complete stock ledgers.
            </p>
          </div>
          <button
            onClick={() => setShowItemModal(true)}
            className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-lg shadow-orange-500/20 transition"
          >
            <Plus className="w-4 h-4" /> Add Inventory Item
          </button>
        </div>

        {/* Section 1: Item Master Table */}
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border font-bold text-xs">
            Hospital Inventory Item Master ({items.length})
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Item Code</th>
                  <th className="py-3 px-4">Item Name</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Storage Location</th>
                  <th className="py-3 px-4">Min Alert Threshold</th>
                  <th className="py-3 px-4">Current Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {items.map((i) => (
                  <tr key={i.id} className="hover:bg-muted/40 transition">
                    <td className="py-3 px-4 font-mono font-bold text-orange-600 dark:text-orange-400">{i.itemCode}</td>
                    <td className="py-3 px-4 font-semibold text-foreground">{i.name}</td>
                    <td className="py-3 px-4 text-muted-foreground">{i.category}</td>
                    <td className="py-3 px-4 text-muted-foreground">{i.location || 'Central Store'}</td>
                    <td className="py-3 px-4 text-muted-foreground">{i.minStockAlert} {i.unit}</td>
                    <td className="py-3 px-4 font-bold text-foreground">{i.totalStock} {i.unit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 2: Suppliers & Purchase Orders */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border p-5 rounded-2xl shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-foreground border-b border-border pb-2 flex items-center gap-2">
              <Truck className="w-4 h-4 text-orange-500" /> Supplier Directory
            </h3>
            <div className="space-y-2">
              {suppliers.map((s) => (
                <div key={s.id} className="p-3 rounded-xl bg-muted/30 border border-border text-xs flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-foreground">{s.name}</div>
                    <div className="text-[11px] text-muted-foreground">Contact: {s.contactPerson} ({s.phone})</div>
                  </div>
                  <span className="text-[10px] bg-emerald-500/15 text-emerald-600 font-bold px-2 py-0.5 rounded">{s.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border p-5 rounded-2xl shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-foreground border-b border-border pb-2 flex items-center gap-2">
              <History className="w-4 h-4 text-orange-500" /> Recent Stock Ledger Transactions
            </h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {transactions.map((tx) => (
                <div key={tx.id} className="p-2.5 rounded-xl bg-muted/30 border border-border text-xs flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-foreground">
                      {tx.type} • {tx.inventoryItem?.name || tx.medicine?.name || 'Stock Adjustment'}
                    </div>
                    <div className="text-[10px] text-muted-foreground">By: {tx.performedBy}</div>
                  </div>
                  <span className="font-mono font-bold text-orange-600">Qty: {tx.quantity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal: New Item */}
        {showItemModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-base font-bold text-foreground">Add Inventory Master Item</h3>
                <button onClick={() => setShowItemModal(false)} className="text-muted-foreground"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleCreateItem} className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Item Code *</label>
                    <input
                      type="text"
                      required
                      value={itemForm.itemCode}
                      onChange={(e) => setItemForm({ ...itemForm, itemCode: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Item Name *</label>
                    <input
                      type="text"
                      required
                      value={itemForm.name}
                      onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Category</label>
                    <input
                      type="text"
                      value={itemForm.category}
                      onChange={(e) => setItemForm({ ...itemForm, category: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Unit (Box/Pack/Pcs)</label>
                    <input
                      type="text"
                      value={itemForm.unit}
                      onChange={(e) => setItemForm({ ...itemForm, unit: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Initial Stock</label>
                    <input
                      type="number"
                      value={itemForm.initialStock}
                      onChange={(e) => setItemForm({ ...itemForm, initialStock: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Min Stock Alert</label>
                    <input
                      type="number"
                      value={itemForm.minStockAlert}
                      onChange={(e) => setItemForm({ ...itemForm, minStockAlert: e.target.value })}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-border">
                  <button type="submit" className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-xl font-semibold">
                    Create Item Master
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
