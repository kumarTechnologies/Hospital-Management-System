# 🏥 AuraCare HMS — Internal Hospital Management System

> Production-ready, enterprise-grade Hospital Management System (HMS) built with Next.js 15, React 19, TypeScript, Tailwind CSS, Prisma ORM, and SQLite. Featuring strict role-gated category portals, Admin credential generation, dual Light/Dark mode themes, and comprehensive clinical workflows.

---

## 🌟 Key Features

### 🌓 1. Dual Light & Dark Mode Engine
- **Instant Persistence**: Toggle seamlessly between crisp Light Mode and sleek Dark Mode with `localStorage` persistence.
- **Theme Toggle**: Accessible directly from the global header navigation bar and sign-in page.
- **High-Contrast Design System**: Custom tailored HSL CSS variables providing clean contrast, vibrant primary teal accents, and high readability across all cards, modals, and tables.

### 🔑 2. Admin Staff Credential Generator & Password Management
- **Official Staff Email & Password Generator**: Hospital Admins can generate official category email logins and secure passwords for any staff member in `/staff`.
- **Printable Credential Badge Cards**: Copyable and printable credential cards for easy staff onboarding.
- **Admin Password Reset**: Secure API endpoint (`/api/users/reset-password`) for Admins to reset or regenerate passwords anytime.

### 🔒 3. Category Stalls Selector Hub & Strict Role Guards
- **Hospital Category Stalls Hub (`/stalls`)**: Interactive dashboard displaying all 9 hospital stalls with live authentication status badges (`Authenticated` vs `Credential Needed`).
- **Category Guard (`CategoryGuard`)**: High-security wrapper blocking unauthorized cross-category portal access.
- **Stall Authentication Modal (`StallAuthModal`)**: Inline credential prompt for entering Admin-generated Email & Password when switching category stalls.

### 🏢 4. Dedicated Role-Gated Category Portals
1. 🩺 **Doctor Category Portal (`/portal/doctor`)**: OPD queue management, today's consultations, digital prescription writer, ordering lab & radiology tests.
2. 🩺 **Nurse Category Portal (`/portal/nurse`)**: Inpatient ward bed occupancy map, vitals recording (Temp, BP, Pulse, SpO2), Medication Administration Schedule (MAR), Emergency Triage desk.
3. 💊 **Pharmacist Category Portal (`/portal/pharmacist`)**: Digital doctor prescription fulfillment queue, First-Expired First-Out (FEFO) medicine batch selector, stock alerts, receipt printing.
4. 🧪 **Laboratory Category Portal (`/portal/laboratory`)**: Lab test orders queue (CBC, KFT, LFT, FBS, Urine), specimen collection logger, test result entry with reference range verification.
5. ☢️ **Radiology Category Portal (`/portal/radiology`)**: Imaging procedure requests (X-Ray, CT, MRI, USG, ECG), radiologist clinical findings entry, report upload.
6. 💳 **Billing & Cashier Category Portal (`/portal/billing`)**: Patient invoices, Cash/UPI/Card payment processing counter, receipt printing, insurance claim approvals.
7. 📦 **Inventory Category Portal (`/portal/inventory`)**: Central medical consumables ledger, low-stock reorder triggers, supplier purchase orders.
8. 📋 **Receptionist Category Portal (`/portal/receptionist`)**: New patient UHID registration desk, OPD token queue generator, doctor appointment booking.
9. 🏢 **Hospital Admin Portal (`/portal/admin`)**: Staff credential generator, roster control, system audit log viewer, department configuration.

---

## 🔐 Default Demo Accounts & Admin Credentials

| Role / Category Stall | Official Staff Email Login | Default Password | Access Level |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `admin@auracare.com` | `password123` | Full System Control |
| **Hospital Admin** | `hospadmin@auracare.com` | `password123` | Staff Credentials & Config |
| **Doctor** | `dr.sharma@auracare.com` | `password123` | OPD Consultations & Rx |
| **Nurse** | `nurse.sunita@auracare.com` | `password123` | IPD Beds, Vitals & MAR |
| **Pharmacist** | `pharmacist.amit@auracare.com` | `password123` | FEFO Dispensing & Stock |
| **Lab Technician** | `lab.tech@auracare.com` | `password123` | Specimen & Test Results |
| **Radiology Tech** | `radiology.tech@auracare.com` | `password123` | Imaging Reports & Scans |
| **Billing Staff** | `billing.staff@auracare.com` | `password123` | Invoices & Payment Counter |
| **Inventory Manager** | `inventory.mgr@auracare.com` | `password123` | Requisition & Suppliers |
| **Receptionist** | `receptionist@auracare.com` | `password123` | UHID Registration & Tokens |

---

## 🛠️ Tech Stack & Architecture

- **Framework**: Next.js 15 (App Router, Server Actions, Route Handlers)
- **UI & Styling**: React 19, Tailwind CSS v3, Lucide React Icons
- **Database & ORM**: SQLite, Prisma ORM 6
- **Authentication**: Jose JWT (HTTP-Only Secure Cookie Session)
- **Data Visualizations**: Recharts
- **Language**: TypeScript

---

## ⚡ Quick Start & Local Setup Guide

### 1. Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn

### 2. Installation & Database Setup
```bash
# Clone repository
git clone https://github.com/mohit-aura/hms.git
cd hms

# Install dependencies
npm install

# Push database schema & generate Prisma Client
npx prisma db push

# Seed initial database with 50+ demo patients, doctors, beds, & inventory
npx prisma db seed
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to access AuraCare HMS.

---

## 📂 Project Directory Structure

```
HMS/
├── prisma/
│   ├── schema.prisma      # Prisma database schema definition
│   └── seed.ts            # Database seed script for realistic demo data
├── src/
│   ├── app/
│   │   ├── api/           # API routes (Auth, Patients, Users, IPD, OPD, Billing, etc.)
│   │   ├── portal/        # Role-gated category portal pages (Doctor, Nurse, Admin...)
│   │   ├── stalls/        # Category Stalls Hub page
│   │   ├── staff/         # Admin Staff Credentials Management page
│   │   ├── readme/        # In-App README documentation viewer
│   │   ├── globals.css    # Tailwind CSS design system tokens
│   │   └── layout.tsx     # Root App Layout with ThemeProvider
│   ├── components/
│   │   ├── auth/          # CategoryGuard & StallAuthModal security components
│   │   ├── layout/        # AppLayout, Header, and Sidebar components
│   │   ├── theme/         # ThemeProvider context & ThemeToggle component
│   │   └── ui/            # Reusable UI badges and RoleSwitcher
│   └── lib/
│       ├── auth.ts        # JWT session verification & password hashing
│       ├── constants.ts   # Role definitions, department list & triage levels
│       └── prisma.ts      # Prisma Client instance
└── README.md              # Project documentation
```

---

## 📄 License & Attribution

Built with ❤️ for hospital administrative and healthcare workflows. Distributed under the MIT License.
