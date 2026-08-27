'use client';

import React, { useEffect, useState } from 'react';
import { ShieldAlert, Lock, ArrowLeft, RefreshCw, KeyRound } from 'lucide-react';
import StallAuthModal from './StallAuthModal';
import { ROLE_LABELS } from '@/lib/constants';

interface CategoryGuardProps {
  allowedRoles: string[];
  stallName: string;
  children: React.ReactNode;
}

export default function CategoryGuard({ allowedRoles, stallName, children }: CategoryGuardProps) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const checkSession = () => {
    setLoading(true);
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    checkSession();
  }, []);

  if (loading) {
    return (
      <div className="h-screen bg-background flex flex-col items-center justify-center gap-3">
        <RefreshCw className="w-8 h-8 text-teal-500 animate-spin" />
        <p className="text-xs text-muted-foreground font-semibold">Verifying Category Stall Permissions...</p>
      </div>
    );
  }

  const userRole = user?.role;
  const isAllowed = userRole && (userRole === 'SUPER_ADMIN' || allowedRoles.includes(userRole));

  if (!isAllowed) {
    const requiredRoleLabel = allowedRoles
      .map((r) => ROLE_LABELS[r]?.label || r)
      .join(' / ');
    const activeRoleLabel = userRole ? ROLE_LABELS[userRole]?.label || userRole : 'Unauthenticated';

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 flex items-center justify-center p-6 text-foreground">
        <div className="max-w-lg w-full bg-card/90 backdrop-blur-xl border border-red-500/30 rounded-3xl p-8 shadow-2xl space-y-6 text-center">
          <div className="w-16 h-16 rounded-3xl bg-red-500/10 border border-red-500/30 text-red-500 flex items-center justify-center mx-auto shadow-lg shadow-red-500/10">
            <ShieldAlert className="w-9 h-9" />
          </div>

          <div>
            <h1 className="text-xl font-bold text-foreground">Strict Access Blocked</h1>
            <p className="text-xs text-red-400 font-semibold mt-1">
              Restricted Hospital Stall Portal ({stallName})
            </p>
          </div>

          <div className="bg-muted/40 p-4 rounded-2xl border border-border text-xs text-left space-y-2 font-mono">
            <div className="flex justify-between">
              <span className="text-muted-foreground font-sans">Current Active Account:</span>
              <span className="font-bold text-foreground font-sans">{user?.name || 'Guest'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground font-sans">Your Logged-In Role:</span>
              <span className="font-bold text-amber-500 font-sans">{activeRoleLabel}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-2">
              <span className="text-muted-foreground font-sans">Required Category Role:</span>
              <span className="font-bold text-teal-400 font-sans">{requiredRoleLabel}</span>
            </div>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            Hospital security policy strictly prevents cross-stall access. To open the <span className="font-bold text-foreground">{stallName}</span>, you must authenticate using Admin-generated credentials assigned to this category.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => (window.location.href = '/stalls')}
              className="flex-1 bg-muted hover:bg-accent text-foreground py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border border-border transition"
            >
              <ArrowLeft className="w-4 h-4" /> Go to Category Stalls Hub
            </button>

            <button
              onClick={() => setShowModal(true)}
              className="flex-1 bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-500 hover:to-teal-400 text-white py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-teal-500/25 transition"
            >
              <KeyRound className="w-4 h-4" /> Enter {stallName} Credentials
            </button>
          </div>
        </div>

        <StallAuthModal
          targetRole={allowedRoles[0]}
          stallName={stallName}
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onSuccess={() => window.location.reload()}
        />
      </div>
    );
  }

  return <>{children}</>;
}
