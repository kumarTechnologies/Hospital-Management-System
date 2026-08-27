'use client';

import React, { useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { Settings, Building2, Save, CheckCircle } from 'lucide-react';

export default function SettingsPage() {
  const [hospitalName, setHospitalName] = useState('AuraCare Multispecialty Hospital & Research Center');
  const [address, setAddress] = useState('100 Healthcare Boulevard, Sector 62');
  const [phone, setPhone] = useState('+91 11 2345 6789');
  const [taxRate, setTaxRate] = useState('12.0');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout>
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Settings className="w-5 h-5 text-teal-500" />
            Hospital Profile & System Configuration Settings
          </h1>
          <p className="text-xs text-muted-foreground">
            Configure hospital branding, address, consultation fee defaults, tax settings, and system parameters.
          </p>
        </div>

        {saved && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 rounded-xl text-xs font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4" /> Hospital configuration settings updated successfully!
          </div>
        )}

        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-foreground border-b border-border pb-2 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-teal-500" /> General Hospital Profile
          </h3>

          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-muted-foreground mb-1">Hospital Name *</label>
              <input
                type="text"
                required
                value={hospitalName}
                onChange={(e) => setHospitalName(e.target.value)}
                className="w-full bg-muted/60 border border-input p-2.5 rounded-xl font-semibold"
              />
            </div>

            <div>
              <label className="block font-semibold text-muted-foreground mb-1">Address *</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-muted/60 border border-input p-2.5 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-muted-foreground mb-1">Contact Phone</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-muted/60 border border-input p-2.5 rounded-xl font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-muted-foreground mb-1">Default GST / Tax Rate (%)</label>
                <input
                  type="text"
                  value={taxRate}
                  onChange={(e) => setTaxRate(e.target.value)}
                  className="w-full bg-muted/60 border border-input p-2.5 rounded-xl font-mono"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-border flex justify-end">
              <button
                type="submit"
                className="bg-teal-600 hover:bg-teal-500 text-white px-5 py-2 rounded-xl font-semibold flex items-center gap-2 shadow"
              >
                <Save className="w-4 h-4" /> Save Hospital Settings
              </button>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
