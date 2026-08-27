'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { FileText, TrendingUp, Users, DollarSign, BedDouble, Stethoscope } from 'lucide-react';

export default function ReportsPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch('/api/reports')
      .then((r) => r.json())
      .then((data) => setStats(data.stats || {}));
  }, []);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
            <FileText className="w-5 h-5 text-teal-500" />
            Hospital Reports, Financial Analytics & Clinical Workload
          </h1>
          <p className="text-xs text-muted-foreground">
            Executive hospital reporting suite. OPD vs IPD volumes, revenue breakdown, pharmacy consumption, and bed metrics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-border p-5 rounded-2xl shadow-sm space-y-2">
            <div className="text-xs text-muted-foreground font-semibold">Total Revenue Generated</div>
            <div className="text-3xl font-extrabold text-teal-600 dark:text-teal-400">
              ₹{(stats?.revenue || 0).toLocaleString()}
            </div>
            <div className="text-[11px] text-muted-foreground">Collected across OPD, IPD, Lab, Rad, and Pharmacy</div>
          </div>

          <div className="bg-card border border-border p-5 rounded-2xl shadow-sm space-y-2">
            <div className="text-xs text-muted-foreground font-semibold">Outstanding Due Payments</div>
            <div className="text-3xl font-extrabold text-red-500">
              ₹{(stats?.pendingPayments || 0).toLocaleString()}
            </div>
            <div className="text-[11px] text-muted-foreground">Pending patient & insurance bills</div>
          </div>

          <div className="bg-card border border-border p-5 rounded-2xl shadow-sm space-y-2">
            <div className="text-xs text-muted-foreground font-semibold">IPD Bed Occupancy Rate</div>
            <div className="text-3xl font-extrabold text-purple-600 dark:text-purple-400">
              {Math.round(((stats?.occupiedBeds || 0) / (stats?.totalBeds || 1)) * 100)}%
            </div>
            <div className="text-[11px] text-muted-foreground">
              {stats?.occupiedBeds} occupied / {stats?.totalBeds} total hospital beds
            </div>
          </div>
        </div>

        <div className="bg-card border border-border p-5 rounded-2xl shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-foreground border-b border-border pb-2">
            Operational Clinical Metrics Summary
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="p-3 rounded-xl bg-muted/40 border border-border">
              <div className="text-muted-foreground">Registered Patients</div>
              <div className="text-xl font-bold text-foreground">{stats?.totalPatients}</div>
            </div>
            <div className="p-3 rounded-xl bg-muted/40 border border-border">
              <div className="text-muted-foreground">OPD Consultations</div>
              <div className="text-xl font-bold text-foreground">{stats?.opdCount}</div>
            </div>
            <div className="p-3 rounded-xl bg-muted/40 border border-border">
              <div className="text-muted-foreground">Active Admissions</div>
              <div className="text-xl font-bold text-foreground">{stats?.ipdCount}</div>
            </div>
            <div className="p-3 rounded-xl bg-muted/40 border border-border">
              <div className="text-muted-foreground">Emergency Triages</div>
              <div className="text-xl font-bold text-foreground">{stats?.emergencyCount}</div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
