'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { History, Shield, Lock } from 'lucide-react';

export default function AuditPage() {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/audit')
      .then((r) => r.json())
      .then((data) => setLogs(data.auditLogs || []));
  }, []);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
            <History className="w-5 h-5 text-teal-500" />
            Immutable System Security & Audit Logs
          </h1>
          <p className="text-xs text-muted-foreground">
            Complete chronological audit trail recording user operations, record modifications, logins, and clinical transactions.
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border font-bold text-xs flex items-center justify-between">
            <span>System Activity Audit Trail ({logs.length} Logged Events)</span>
            <span className="text-[10px] bg-emerald-500/15 text-emerald-600 font-bold px-2 py-0.5 rounded flex items-center gap-1">
              <Lock className="w-3 h-3" /> Immutable Logs
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Timestamp</th>
                  <th className="py-3 px-4">User & Role</th>
                  <th className="py-3 px-4">Action Event</th>
                  <th className="py-3 px-4">Module</th>
                  <th className="py-3 px-4">Diff / Event Summary</th>
                  <th className="py-3 px-4">IP Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-muted/40 transition">
                    <td className="py-3 px-4 font-mono text-[11px] text-muted-foreground">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-foreground">{log.userName}</div>
                      <div className="text-[10px] text-teal-600 dark:text-teal-400 font-bold">{log.userRole}</div>
                    </td>
                    <td className="py-3 px-4 font-bold text-foreground">{log.action}</td>
                    <td className="py-3 px-4">
                      <span className="bg-muted px-2 py-0.5 rounded font-mono text-[10px]">{log.module}</span>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{log.newValue || log.previousValue || 'N/A'}</td>
                    <td className="py-3 px-4 font-mono text-muted-foreground text-[11px]">{log.ipAddress || '127.0.0.1'}</td>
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
