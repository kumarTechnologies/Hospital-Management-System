export const USER_ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  HOSPITAL_ADMIN: 'HOSPITAL_ADMIN',
  RECEPTIONIST: 'RECEPTIONIST',
  DOCTOR: 'DOCTOR',
  NURSE: 'NURSE',
  PHARMACIST: 'PHARMACIST',
  LAB_TECH: 'LAB_TECH',
  RADIOLOGY_TECH: 'RADIOLOGY_TECH',
  BILLING_STAFF: 'BILLING_STAFF',
  INVENTORY_MANAGER: 'INVENTORY_MANAGER',
} as const;

export type UserRole = keyof typeof USER_ROLES;

export const ROLE_LABELS: Record<string, { label: string; badge: string; color: string }> = {
  SUPER_ADMIN: { label: 'Super Admin', badge: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300', color: '#9333ea' },
  HOSPITAL_ADMIN: { label: 'Hospital Admin', badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300', color: '#4f46e5' },
  RECEPTIONIST: { label: 'Receptionist', badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300', color: '#10b981' },
  DOCTOR: { label: 'Doctor', badge: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300', color: '#2563eb' },
  NURSE: { label: 'Nurse', badge: 'bg-pink-100 text-pink-800 dark:bg-pink-950 dark:text-pink-300', color: '#ec4899' },
  PHARMACIST: { label: 'Pharmacist', badge: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300', color: '#f59e0b' },
  LAB_TECH: { label: 'Lab Technician', badge: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300', color: '#06b6d4' },
  RADIOLOGY_TECH: { label: 'Radiology Tech', badge: 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300', color: '#14b8a6' },
  BILLING_STAFF: { label: 'Billing Staff', badge: 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300', color: '#16a34a' },
  INVENTORY_MANAGER: { label: 'Inventory Manager', badge: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300', color: '#ea580c' },
};

export const DEPARTMENTS = [
  { code: 'GEN_MED', name: 'General Medicine', description: 'Internal Medicine and Primary OPD Care' },
  { code: 'CARDIO', name: 'Cardiology', description: 'Heart and Cardiovascular Care' },
  { code: 'NEPHRO', name: 'Nephrology / Kidney', description: 'Renal and Kidney Dialysis' },
  { code: 'PULMO', name: 'Pulmonology / Chest', description: 'Respiratory and Respiratory Intensive Care' },
  { code: 'PED', name: 'Pediatrics', description: 'Child and Adolescent Healthcare' },
  { code: 'ORTHO', name: 'Orthopedics', description: 'Bone, Joint and Trauma Surgery' },
  { code: 'GYNEC', name: 'Gynecology & Obstetrics', description: 'Women Healthcare and Maternity' },
  { code: 'DERMA', name: 'Dermatology', description: 'Skin, Hair and Cosmetic Science' },
  { code: 'ENT', name: 'ENT (Ear, Nose, Throat)', description: 'Otolaryngology and Head & Neck Surgery' },
  { code: 'OPHTHAL', name: 'Ophthalmology', description: 'Eye Care and Vision Surgery' },
  { code: 'SURGERY', name: 'General Surgery', description: 'General & Minimally Invasive Surgery' },
  { code: 'EMERGENCY', name: 'Emergency & Critical Care', description: '24x7 Emergency Resuscitation' },
];

export const ICD10_MOCK_CODES = [
  { code: 'I10', title: 'Essential (primary) hypertension' },
  { code: 'E11.9', title: 'Type 2 diabetes mellitus without complications' },
  { code: 'J45.909', title: 'Unspecified asthma, uncomplicated' },
  { code: 'J06.9', title: 'Acute upper respiratory infection, unspecified' },
  { code: 'N18.9', title: 'Chronic kidney disease, unspecified' },
  { code: 'I20.9', title: 'Angina pectoris, unspecified' },
  { code: 'M54.5', title: 'Low back pain' },
  { code: 'K21.9', title: 'Gastro-esophageal reflux disease without esophagitis' },
  { code: 'R50.9', title: 'Fever, unspecified' },
  { code: 'B34.9', title: 'Viral infection, unspecified' },
  { code: 'A09', title: 'Infectious gastroenteritis and colitis, unspecified' },
];

export const TRIAGE_CATEGORIES = {
  CRITICAL: { label: 'Level 1: Critical (Red)', badge: 'bg-red-500 text-white animate-pulse', color: '#ef4444' },
  URGENT: { label: 'Level 2: Urgent (Orange)', badge: 'bg-orange-500 text-white', color: '#f97316' },
  SEMI_URGENT: { label: 'Level 3: Semi-Urgent (Yellow)', badge: 'bg-amber-400 text-slate-900', color: '#fbbf24' },
  NON_URGENT: { label: 'Level 4: Non-Urgent (Green)', badge: 'bg-emerald-500 text-white', color: '#10b981' },
};
