'use client';

import React, { useState } from 'react';
import { Lock, Mail, ArrowRight, X, ShieldAlert, Sparkles } from 'lucide-react';
import { ROLE_LABELS } from '@/lib/constants';

interface StallAuthModalProps {
  targetRole: string;
  stallName: string;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function StallAuthModal({
  targetRole,
  stallName,
  isOpen,
  onClose,
  onSuccess,
}: StallAuthModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const roleMeta = ROLE_LABELS[targetRole] || { label: targetRole, badge: 'bg-slate-200 text-slate-800' };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed for this stall');
      }

      // Verify that logged in user matches target role or is SUPER_ADMIN
      if (data.user.role !== targetRole && data.user.role !== 'SUPER_ADMIN') {
        throw new Error(
          `Entered credentials belong to ${data.user.role}, but ${roleMeta.label} credentials are required for this stall.`
        );
      }

      if (onSuccess) {
        onSuccess();
      } else {
        window.location.reload();
      }
    } catch (err: any) {
      setError(err.message || 'Invalid Stall Credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-teal-500/30 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-teal-500/20 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground">Strict Stall Credentials Required</h3>
              <p className="text-[11px] text-teal-600 dark:text-teal-400 font-semibold">{stallName} Authentication</p>
            </div>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-700 dark:text-amber-300 text-xs flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Admin-Generated Credentials Needed:</span> Please enter the official Email & Password provided by Hospital Admin for the <span className="font-bold underline">{roleMeta.label}</span> category stall.
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-muted-foreground mb-1">Category Staff Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={`${targetRole.toLowerCase().split('_')[0]}@auracare.com`}
                className="w-full bg-muted/60 border border-input pl-9 pr-3 py-2 rounded-xl text-foreground font-mono focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-muted-foreground mb-1">Admin Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-muted/60 border border-input pl-9 pr-3 py-2 rounded-xl text-foreground font-mono focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-500 hover:to-teal-400 text-white font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-teal-500/25 transition disabled:opacity-50"
            >
              {loading ? (
                <span>Authenticating Stall...</span>
              ) : (
                <>
                  <span>Authenticate & Open {stallName}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

        <div className="text-[10px] text-muted-foreground text-center pt-2 border-t border-border">
          Need stall credentials? Contact Hospital Admin via Staff Administration.
        </div>
      </div>
    </div>
  );
}
