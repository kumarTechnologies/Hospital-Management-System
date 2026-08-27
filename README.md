# 🏥 AuraCare HMS — Internal Hospital Management System

> Production-ready, enterprise-grade **Internal Hospital Management System (HMS)** designed exclusively for hospital staff and administrators. Built with Next.js 15, React 19, TypeScript, Tailwind CSS, Prisma ORM, and SQLite.

AuraCare HMS provides a centralized platform for managing hospital operations across clinical, administrative, pharmacy, laboratory, radiology, billing, inventory, reception, and management departments.

**This system is designed for internal hospital operations and does not include a public-facing hospital website.**

---

## 🌟 Key Features

### 🌓 1. Light & Dark Mode

* Instant Light/Dark theme switching
* Theme persistence using `localStorage`
* Theme toggle available from the global navigation
* High-contrast UI designed for hospital workflows
* Consistent design system across dashboards, tables, forms, cards, and modals

---

### 🔐 2. Staff Authentication & Credential Management

Hospital administrators can manage staff accounts and access permissions.

Features include:

* Staff account creation
* Official hospital email/login generation
* Secure password generation
* Password reset and regeneration
* Role-based access control
* Staff credential management
* Printable credential cards
* Secure HTTP-only session cookies
* Protected API routes
* Category-level authorization

> **Security:** No real passwords or authentication secrets are stored in this README. Demo credentials should be configured through environment variables or created through the application's Admin interface.

---

### 🏥 3. Hospital Category/Stall Hub

The `/stalls` section acts as the central internal hospital navigation hub.

It provides:

* Department/category selection
* Authentication status
* Role-based access
* Protected category portals
* Credential authentication when switching departments
* Unauthorized-access prevention

Each category is isolated using the `CategoryGuard` security component.

---

# 🏢 Internal Hospital Portals

AuraCare HMS contains dedicated portals for different hospital departments.

---

## 🩺 1. Doctor Portal

**Route:** `/portal/doctor`

Features:

* OPD patient queue
* Today's consultations
* Patient medical records
* Consultation notes
* Diagnosis management
* Digital prescription generation
* Laboratory test ordering
* Radiology investigation ordering
* Patient history review
* Follow-up management

---

## 👩‍⚕️ 2. Nurse Portal

**Route:** `/portal/nurse`

Features:

* Inpatient ward management
* Bed occupancy map
* Patient vitals recording
* Temperature
* Blood pressure
* Pulse
* SpO₂
* Medication Administration Record (MAR)
* Nursing notes
* Emergency triage
* Patient monitoring

---

## 💊 3. Pharmacist Portal

**Route:** `/portal/pharmacist`

Features:

* Prescription fulfillment queue
* Digital prescription verification
* Medicine dispensing
* FEFO batch selection
* Medicine stock monitoring
* Expiry tracking
* Low-stock alerts
* Pharmacy transaction records
* Receipt generation

---

## 🧪 4. Laboratory Portal

**Route:** `/portal/laboratory`

Features:

* Laboratory order queue
* CBC
* KFT
* LFT
* FBS
* Urine examination
* Other configurable investigations
* Specimen collection tracking
* Sample status management
* Test result entry
* Reference range verification
* Laboratory report generation

---

## ☢️ 5. Radiology Portal

**Route:** `/portal/radiology`

Features:

* Imaging request queue
* X-Ray
* CT
* MRI
* USG
* ECG
* Imaging procedure tracking
* Radiologist findings
* Clinical observations
* Report generation
* Report upload
* Patient investigation history

---

## 💳 6. Billing & Cashier Portal

**Route:** `/portal/billing`

Features:

* Patient billing
* Invoice generation
* Payment collection
* Cash payments
* UPI payments
* Card payments
* Payment history
* Receipt printing
* Insurance processing
* Billing reports
* Outstanding payment tracking

---

## 📦 7. Inventory Portal

**Route:** `/portal/inventory`

Features:

* Medical consumables management
* Medicine/consumable stock
* Stock-in and stock-out
* Inventory ledger
* Low-stock alerts
* Reorder management
* Supplier management
* Purchase requisitions
* Purchase orders
* Stock movement history
* Inventory reporting

---

## 📋 8. Receptionist Portal

**Route:** `/portal/receptionist`

Features:

* New patient registration
* UHID generation
* Patient search
* OPD registration
* Token generation
* Appointment management
* Doctor appointment booking
* Patient demographic information
* Visit history
* Registration records

---

## 🏢 9. Hospital Admin Portal

**Route:** `/portal/admin`

Features:

* Staff account management
* Staff credential generation
* Password reset
* Role management
* Department configuration
* Hospital roster management
* System configuration
* Audit log viewer
* User activity monitoring
* Access control management

---

# 🔑 Demo Authentication

For security reasons, **passwords are intentionally not included in this README**.

| Role / Category | Demo Login                     | Password               |
| --------------- | ------------------------------ | ---------------------- |
| Super Admin     | `admin@auracare.com`           | **Configured locally** |
| Hospital Admin  | `hospadmin@auracare.com`       | **Configured locally** |
| Doctor          | `dr.sharma@auracare.com`       | **Configured locally** |
| Nurse           | `nurse.sunita@auracare.com`    | **Configured locally** |
| Pharmacist      | `pharmacist.amit@auracare.com` | **Configured locally** |
| Laboratory      | `lab.tech@auracare.com`        | **Configured locally** |
| Radiology       | `radiology.tech@auracare.com`  | **Configured locally** |
| Billing         | `billing.staff@auracare.com`   | **Configured locally** |
| Inventory       | `inventory.mgr@auracare.com`   | **Configured locally** |
| Receptionist    | `receptionist@auracare.com`    | **Configured locally** |

### Recommended Credential Setup

Store development credentials in your local environment configuration rather than committing them to Git.

Example:

```env
ADMIN_EMAIL=admin@auracare.com
ADMIN_PASSWORD=your-local-password

HOSPITAL_ADMIN_EMAIL=hospadmin@auracare.com
HOSPITAL_ADMIN_PASSWORD=your-local-password

JWT_SECRET=your-local-secret
```

> **Never commit `.env`, `.env.local`, production credentials, JWT secrets, API keys, or database credentials to GitHub.**

Add the following to `.gitignore`:

```gitignore
.env
.env.local
.env.development.local
.env.production.local
```

---

# 🛠️ Technology Stack

| Layer          | Technology               |
| -------------- | ------------------------ |
| Framework      | Next.js 15               |
| Frontend       | React 19                 |
| Language       | TypeScript               |
| Styling        | Tailwind CSS v3          |
| Icons          | Lucide React             |
| Database       | SQLite                   |
| ORM            | Prisma 6                 |
| Authentication | Jose JWT                 |
| Sessions       | HTTP-Only Secure Cookies |
| Charts         | Recharts                 |
| Architecture   | Next.js App Router       |

---

# 🏗️ Architecture

```text
                         ┌─────────────────────┐
                         │   Hospital Staff    │
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │   Authentication    │
                         │   & Role Validation │
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │   Hospital Stalls   │
                         │      /stalls        │
                         └──────────┬──────────┘
                                    │
              ┌─────────────────────┼─────────────────────┐
              │                     │                     │
              ▼                     ▼                     ▼
        Doctor Portal         Nurse Portal          Admin Portal
              │                     │                     │
              ▼                     ▼                     ▼
        Clinical Care          IPD/Ward             Management
                                   
              ┌─────────────────────────────────────────┐
              │                                         │
              ▼                                         ▼
        Pharmacy / Lab / Radiology                Billing / Inventory
```

---

# 📂 Project Structure

```text
HMS/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── patients/
│   │   │   ├── appointments/
│   │   │   ├── opd/
│   │   │   ├── ipd/
│   │   │   ├── pharmacy/
│   │   │   ├── laboratory/
│   │   │   ├── radiology/
│   │   │   ├── billing/
│   │   │   └── inventory/
│   │   │
│   │   ├── portal/
│   │   │   ├── doctor/
│   │   │   ├── nurse/
│   │   │   ├── pharmacist/
│   │   │   ├── laboratory/
│   │   │   ├── radiology/
│   │   │   ├── billing/
│   │   │   ├── inventory/
│   │   │   ├── receptionist/
│   │   │   └── admin/
│   │   │
│   │   ├── stalls/
│   │   ├── staff/
│   │   ├── readme/
│   │   ├── globals.css
│   │   └── layout.tsx
│   │
│   ├── components/
│   │   ├── auth/
│   │   │   ├── CategoryGuard.tsx
│   │   │   └── StallAuthModal.tsx
│   │   │
│   │   ├── layout/
│   │   │   ├── AppLayout.tsx
│   │   │   ├── Header.tsx
│   │   │   └── Sidebar.tsx
│   │   │
│   │   ├── theme/
│   │   │   ├── ThemeProvider.tsx
│   │   │   └── ThemeToggle.tsx
│   │   │
│   │   └── ui/
│   │
│   └── lib/
│       ├── auth.ts
│       ├── constants.ts
│       └── prisma.ts
│
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

---

# ⚡ Quick Start

## 1. Prerequisites

Install:

* Node.js 18+
* npm or yarn
* Git

---

## 2. Clone Repository

```bash
git clone https://github.com/mohit-aura/hms.git
cd hms
```

---

## 3. Install Dependencies

```bash
npm install
```

---

## 4. Configure Environment Variables

Create a local environment file:

```bash
cp .env.example .env
```

Then configure the required credentials and secrets.

Example:

```env
DATABASE_URL="file:./dev.db"

JWT_SECRET="replace-with-a-secure-random-secret"

ADMIN_EMAIL="admin@auracare.com"
ADMIN_PASSWORD="set-your-local-password"
```

**Do not commit `.env` to GitHub.**

---

## 5. Initialize Database

```bash
npx prisma db push
```

Generate Prisma Client:

```bash
npx prisma generate
```

---

## 6. Seed Demo Data

```bash
npx prisma db seed
```

The seed process can populate development data such as:

* Patients
* Doctors
* Nurses
* Hospital beds
* Appointments
* OPD records
* Inventory
* Medicines
* Laboratory tests
* Radiology procedures
* Billing records

---

## 7. Start Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

# 🔒 Security Guidelines

Because AuraCare HMS handles hospital-related information, security should be treated as a core architectural requirement.

### Authentication

* Use secure password hashing
* Never store plaintext passwords
* Use HTTP-only cookies for sessions
* Use strong JWT secrets
* Implement session expiration
* Validate authentication server-side

### Authorization

Every protected portal should verify:

```text
Authenticated User
        │
        ▼
Valid Session?
        │
       YES
        │
        ▼
Correct Role?
        │
       YES
        │
        ▼
Allow Access
```

Do not rely only on frontend route protection.

---

### Environment Variables

Never commit:

```text
.env
.env.local
database credentials
JWT secrets
API keys
production passwords
private certificates
```

Use `.env.example` for documenting required variables without exposing their values.

---

# 🧾 Audit & Accountability

The system should maintain audit information for sensitive operations, including:

* Login attempts
* Patient record access
* Patient record modification
* Prescription creation
* Medicine dispensing
* Billing transactions
* Inventory adjustments
* Staff account creation
* Password resets
* Role changes
* Administrative configuration changes

Recommended audit fields:

```text
User
Action
Resource
Timestamp
IP Address
Previous Value
New Value
```

---

# 🏥 Core Hospital Workflow

```text
Reception
   │
   ▼
Patient Registration
   │
   ▼
UHID Generation
   │
   ▼
OPD Appointment / Token
   │
   ▼
Doctor Consultation
   │
   ├───────────────┐
   ▼               ▼
Laboratory       Radiology
   │               │
   └───────┬───────┘
           ▼
      Investigation
        Results
           │
           ▼
    Doctor Review
           │
           ▼
     Prescription
           │
           ▼
       Pharmacy
           │
           ▼
        Billing
           │
           ▼
     Visit Complete
```

For inpatient workflows:

```text
Admission
   │
   ▼
Bed Allocation
   │
   ▼
Nursing Assessment
   │
   ▼
Vitals + MAR
   │
   ▼
Doctor Rounds
   │
   ├── Laboratory
   ├── Radiology
   └── Pharmacy
   │
   ▼
Treatment
   │
   ▼
Discharge
   │
   ▼
Final Billing
```

---

# 🚧 Development Status

| Module                        | Status         |
| ----------------------------- | -------------- |
| Authentication                | 🟢 Active      |
| Role-Based Access             | 🟢 Active      |
| Admin Portal                  | 🟢 Active      |
| Doctor Portal                 | 🟢 Active      |
| Nurse Portal                  | 🟢 Active      |
| Pharmacy                      | 🟢 Active      |
| Laboratory                    | 🟢 Active      |
| Radiology                     | 🟢 Active      |
| Billing                       | 🟢 Active      |
| Inventory                     | 🟢 Active      |
| Reception                     | 🟢 Active      |
| Audit Logging                 | 🟡 Development |
| Production Security Hardening | 🟡 Required    |

---

# ⚠️ Production Deployment Notice

This project is intended for **internal hospital workflow management**.

Before using it with real patient or hospital data, conduct a professional security and compliance review covering:

* Authentication security
* Authorization
* Encryption
* Database security
* Backup and disaster recovery
* Audit logging
* Access control
* Data retention
* Privacy requirements
* Infrastructure security
* Vulnerability testing

**Demo credentials and development secrets must never be used in production.**

---

# 📄 License

Distributed under the **MIT License**.

Built with ❤️ for modern hospital administration and healthcare workflows.

---

## 👨‍💻 Project

**AuraCare HMS**

Internal Hospital Management System

**Repository:** `mohit-aura/hms`
