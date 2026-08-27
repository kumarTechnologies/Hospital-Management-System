'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  BedDouble,
  Siren,
  CalendarCheck,
  FlaskConical,
  Scan,
  Pill,
  Boxes,
  Receipt,
  FileText,
  ShieldCheck,
  Settings,
  Activity,
  History,
  Building2,
  Store,
  KeyRound,
} from 'lucide-react';

interface SidebarProps {
  userRole: string;
}

export default function Sidebar({ userRole }: SidebarProps) {
  const pathname = usePathname();

  const rolePortalMap: Record<string, string> = {
    DOCTOR: '/portal/doctor',
    NURSE: '/portal/nurse',
    PHARMACIST: '/portal/pharmacist',
    LAB_TECH: '/portal/laboratory',
    RADIOLOGY_TECH: '/portal/radiology',
    BILLING_STAFF: '/portal/billing',
    INVENTORY_MANAGER: '/portal/inventory',
    RECEPTIONIST: '/portal/receptionist',
    HOSPITAL_ADMIN: '/portal/admin',
    SUPER_ADMIN: '/portal/admin',
  };

  const navItems = [
    { name: 'Category Stalls Hub', href: '/stalls', icon: Store, roles: ['ALL'] },
    { name: 'My Category Portal', href: rolePortalMap[userRole] || '/stalls', icon: KeyRound, roles: ['ALL'] },
    { name: 'System Readme', href: '/readme', icon: FileText, roles: ['ALL'] },
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['ALL'] },
    { name: 'Patients', href: '/patients', icon: Users, roles: ['SUPER_ADMIN', 'HOSPITAL_ADMIN', 'RECEPTIONIST', 'DOCTOR', 'NURSE', 'BILLING_STAFF'] },
    { name: 'OPD Consultations', href: '/opd', icon: Stethoscope, roles: ['SUPER_ADMIN', 'HOSPITAL_ADMIN', 'RECEPTIONIST', 'DOCTOR', 'NURSE'] },
    { name: 'IPD Inpatient', href: '/ipd', icon: BedDouble, roles: ['SUPER_ADMIN', 'HOSPITAL_ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST'] },
    { name: 'Emergency & Triage', href: '/emergency', icon: Siren, roles: ['SUPER_ADMIN', 'HOSPITAL_ADMIN', 'DOCTOR', 'NURSE', 'RECEPTIONIST'] },
    { name: 'Appointments', href: '/appointments', icon: CalendarCheck, roles: ['SUPER_ADMIN', 'HOSPITAL_ADMIN', 'RECEPTIONIST', 'DOCTOR'] },
    { name: 'Laboratory', href: '/laboratory', icon: FlaskConical, roles: ['SUPER_ADMIN', 'HOSPITAL_ADMIN', 'LAB_TECH', 'DOCTOR'] },
    { name: 'Radiology / Imaging', href: '/radiology', icon: Scan, roles: ['SUPER_ADMIN', 'HOSPITAL_ADMIN', 'RADIOLOGY_TECH', 'DOCTOR'] },
    { name: 'Pharmacy', href: '/pharmacy', icon: Pill, roles: ['SUPER_ADMIN', 'HOSPITAL_ADMIN', 'PHARMACIST', 'DOCTOR'] },
    { name: 'Inventory & Stock', href: '/inventory', icon: Boxes, roles: ['SUPER_ADMIN', 'HOSPITAL_ADMIN', 'INVENTORY_MANAGER', 'PHARMACIST'] },
    { name: 'Billing & Payments', href: '/billing', icon: Receipt, roles: ['SUPER_ADMIN', 'HOSPITAL_ADMIN', 'BILLING_STAFF', 'RECEPTIONIST'] },
    { name: 'Insurance & TPA', href: '/insurance', icon: ShieldCheck, roles: ['SUPER_ADMIN', 'HOSPITAL_ADMIN', 'BILLING_STAFF'] },
    { name: 'Staff Credentials', href: '/staff', icon: Building2, roles: ['SUPER_ADMIN', 'HOSPITAL_ADMIN'] },
    { name: 'Reports & Analytics', href: '/reports', icon: FileText, roles: ['SUPER_ADMIN', 'HOSPITAL_ADMIN'] },
    { name: 'Audit Logs', href: '/audit', icon: History, roles: ['SUPER_ADMIN', 'HOSPITAL_ADMIN'] },
    { name: 'System Settings', href: '/settings', icon: Settings, roles: ['SUPER_ADMIN', 'HOSPITAL_ADMIN'] },
  ];

  const filteredNav = navItems.filter(
    (item) => item.roles.includes('ALL') || item.roles.includes(userRole) || userRole === 'SUPER_ADMIN'
  );

  return (
    <aside className="w-64 bg-card border-r border-border h-screen flex flex-col shrink-0 no-print select-none">
      {/* Hospital Logo Header */}
      <div className="p-4 border-b border-border flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-teal-400 text-white flex items-center justify-center shadow-lg shadow-teal-500/20">
          <Activity className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-base text-foreground leading-tight tracking-tight">AuraCare HMS</h1>
          <p className="text-[11px] text-muted-foreground font-medium">Internal Hospital Portal</p>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        <div className="px-3 py-1.5 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
          Main Navigation
        </div>
        {filteredNav.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition ${
                isActive
                  ? 'bg-teal-500/15 text-teal-600 dark:text-teal-400 font-semibold'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-teal-600 dark:text-teal-400' : 'opacity-70'}`} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="p-3 border-t border-border bg-muted/40 text-[11px] text-muted-foreground flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Hospital Server Active</span>
        </div>
        <span className="font-mono text-[10px]">v1.0.0</span>
      </div>
    </aside>
  );
}
