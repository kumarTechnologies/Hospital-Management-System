'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import {
  Users,
  Stethoscope,
  BedDouble,
  Siren,
  CalendarCheck,
  FlaskConical,
  Scan,
  Pill,
  DollarSign,
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  Activity,
  CheckCircle,
} from 'lucide-react';

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [lowStock, setLowStock] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/reports')
      .then((res) => res.json())
      .then((data) => {
        if (data.stats) {
          setStats(data.stats);
          setLowStock(data.lowStockMeds || []);
        }
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <AppLayout>
        <div className="h-64 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-teal-500 border-t-transparent animate-spin" />
        </div>
      </AppLayout>
    );
  }

  const cards = [
    { title: 'Total Patients Registered', value: stats?.totalPatients || 0, icon: Users, color: 'text-teal-500', bg: 'bg-teal-500/10' },
    { title: 'OPD Visits Today', value: stats?.opdCount || 0, icon: Stethoscope, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { title: 'Active IPD Admissions', value: stats?.ipdCount || 0, icon: BedDouble, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { title: 'Emergency Triage', value: stats?.emergencyCount || 0, icon: Siren, color: 'text-red-500', bg: 'bg-red-500/10' },
    { title: 'Scheduled Appointments', value: stats?.todayAppointments || 0, icon: CalendarCheck, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { title: 'Pending Lab Orders', value: stats?.pendingLabOrders || 0, icon: FlaskConical, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
    { title: 'Pending Radiology Scans', value: stats?.pendingRadOrders || 0, icon: Scan, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { title: 'Pharmacy Orders Queued', value: stats?.pendingPharmacy || 0, icon: Pill, color: 'text-orange-500', bg: 'bg-orange-500/10' },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-teal-900 via-slate-900 to-teal-950 p-6 rounded-2xl border border-teal-500/20 text-white shadow-xl">
          <div>
            <div className="flex items-center gap-2 text-teal-400 font-semibold text-xs mb-1">
              <Activity className="w-4 h-4 animate-pulse" />
              <span>AuraCare Executive Dashboard</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">Hospital Operational Overview</h1>
            <p className="text-xs text-slate-300 mt-1">Real-time status across OPD, IPD, Emergency, Pharmacy, Lab, Radiology, and Financials.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-white/10 px-4 py-2 rounded-xl text-center backdrop-blur">
              <div className="text-[10px] uppercase font-bold text-teal-300">Total Revenue</div>
              <div className="text-lg font-bold">₹{(stats?.revenue || 0).toLocaleString()}</div>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-xl text-center backdrop-blur">
              <div className="text-[10px] uppercase font-bold text-amber-300">Bed Occupancy</div>
              <div className="text-lg font-bold">
                {stats?.occupiedBeds} / {stats?.totalBeds} Beds
              </div>
            </div>
          </div>
        </div>

        {/* 8 Primary KPI Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="bg-card border border-border p-4 rounded-xl shadow-sm hover:border-teal-500/40 transition">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-muted-foreground">{c.title}</span>
                  <div className={`w-8 h-8 rounded-lg ${c.bg} ${c.color} flex items-center justify-center`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-foreground">{c.value}</div>
                <div className="flex items-center gap-1 text-[11px] text-emerald-500 mt-1 font-semibold">
                  <TrendingUp className="w-3 h-3" />
                  <span>Live System Count</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Middle Visual Workload Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Bed Occupancy Status */}
          <div className="bg-card border border-border p-5 rounded-2xl shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <BedDouble className="w-4 h-4 text-teal-500" />
                IPD Bed Occupancy Gauge
              </h3>
              <span className="text-xs bg-teal-500/15 text-teal-600 dark:text-teal-400 font-semibold px-2 py-0.5 rounded">
                Live Status
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-xs font-semibold">
                <span>Occupied Beds ({stats?.occupiedBeds})</span>
                <span className="text-teal-500 font-bold">
                  {Math.round(((stats?.occupiedBeds || 0) / (stats?.totalBeds || 1)) * 100)}% Capacity
                </span>
              </div>
              <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.round(((stats?.occupiedBeds || 0) / (stats?.totalBeds || 1)) * 100)}%`,
                  }}
                />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
                  <div className="text-xs text-muted-foreground font-medium">Available Beds</div>
                  <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400">{stats?.availableBeds}</div>
                </div>
                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-center">
                  <div className="text-xs text-muted-foreground font-medium">Occupied Beds</div>
                  <div className="text-xl font-bold text-purple-600 dark:text-purple-400">{stats?.occupiedBeds}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Department Workload Distribution */}
          <div className="bg-card border border-border p-5 rounded-2xl shadow-sm space-y-4 lg:col-span-2">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-blue-500" />
                Department OPD Patient Volume
              </h3>
              <span className="text-xs text-muted-foreground">Active Clinical Departments</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { dept: 'General Medicine', count: 18, color: 'border-l-blue-500' },
                { dept: 'Cardiology', count: 12, color: 'border-l-red-500' },
                { dept: 'Nephrology', count: 8, color: 'border-l-amber-500' },
                { dept: 'Pulmonology', count: 10, color: 'border-l-teal-500' },
                { dept: 'Pediatrics', count: 14, color: 'border-l-pink-500' },
                { dept: 'Orthopedics', count: 9, color: 'border-l-purple-500' },
              ].map((d) => (
                <div key={d.dept} className={`p-3 rounded-xl bg-muted/40 border-l-4 ${d.color} border-t border-r border-b border-border space-y-1`}>
                  <div className="text-xs font-semibold text-foreground truncate">{d.dept}</div>
                  <div className="text-lg font-bold text-foreground flex items-center justify-between">
                    <span>{d.count} Visits</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground opacity-70" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Low Stock Medicine Alert Widget */}
        <div className="bg-card border border-border p-5 rounded-2xl shadow-sm space-y-3">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Pharmacy Low-Stock & Reorder Alerts
            </h3>
            <span className="text-xs bg-amber-500/15 text-amber-600 dark:text-amber-400 font-semibold px-2 py-0.5 rounded">
              {lowStock.length} Medicines Reordering
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground font-semibold">
                  <th className="py-2">Medicine Name</th>
                  <th className="py-2">Category</th>
                  <th className="py-2">Current Stock</th>
                  <th className="py-2">Reorder Level</th>
                  <th className="py-2">Unit Price</th>
                  <th className="py-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {lowStock.slice(0, 5).map((m) => (
                  <tr key={m.id} className="hover:bg-muted/40">
                    <td className="py-2.5 font-semibold text-foreground">{m.name}</td>
                    <td className="py-2.5 text-muted-foreground">{m.category}</td>
                    <td className="py-2.5 font-bold text-amber-600 dark:text-amber-400">{m.totalStock} {m.unit}</td>
                    <td className="py-2.5 text-muted-foreground">{m.minStockAlert} {m.unit}</td>
                    <td className="py-2.5 text-foreground">₹{m.sellingPrice}</td>
                    <td className="py-2.5 text-right">
                      <span className="bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold px-2 py-0.5 rounded text-[10px]">
                        Low Stock
                      </span>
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
