import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

function hashPassword(plainText: string): string {
  let hash = 0;
  for (let i = 0; i < plainText.length; i++) {
    const char = plainText.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return `hashed_${Math.abs(hash)}_${plainText.length}`;
}

async function main() {
  console.log('🌱 Seeding AuraCare HMS database with demo records...');

  // 1. Clear existing records
  await prisma.auditLog.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.insuranceClaim.deleteMany();
  await prisma.invoiceItem.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.stockTransaction.deleteMany();
  await prisma.pharmacyTransaction.deleteMany();
  await prisma.medicineBatch.deleteMany();
  await prisma.medicine.deleteMany();
  await prisma.inventoryItem.deleteMany();
  await prisma.purchaseOrder.deleteMany();
  await prisma.supplier.deleteMany();
  await prisma.dischargeSummary.deleteMany();
  await prisma.medicationAdministration.deleteMany();
  await prisma.vitalRecord.deleteMany();
  await prisma.nursingNote.deleteMany();
  await prisma.ipdAdmission.deleteMany();
  await prisma.bed.deleteMany();
  await prisma.room.deleteMany();
  await prisma.ward.deleteMany();
  await prisma.radiologyOrder.deleteMany();
  await prisma.radiologyCatalog.deleteMany();
  await prisma.labResult.deleteMany();
  await prisma.labOrder.deleteMany();
  await prisma.labCatalog.deleteMany();
  await prisma.emergencyTriage.deleteMany();
  await prisma.prescriptionItem.deleteMany();
  await prisma.prescription.deleteMany();
  await prisma.consultation.deleteMany();
  await prisma.opdVisit.deleteMany();
  await prisma.queueToken.deleteMany();
  await prisma.appointment.deleteMany();
  await prisma.patientDocument.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.staff.deleteMany();
  await prisma.doctor.deleteMany();
  await prisma.department.deleteMany();
  await prisma.user.deleteMany();

  // 2. Create Departments
  const departmentsData = [
    { name: 'General Medicine', code: 'GEN_MED', description: 'Internal Medicine and Primary OPD Care' },
    { name: 'Cardiology', code: 'CARDIO', description: 'Heart and Cardiovascular Care' },
    { name: 'Nephrology', code: 'NEPHRO', description: 'Renal and Kidney Dialysis' },
    { name: 'Pulmonology', code: 'PULMO', description: 'Chest and Respiratory Diseases' },
    { name: 'Pediatrics', code: 'PED', description: 'Child & Adolescent Care' },
    { name: 'Orthopedics', code: 'ORTHO', description: 'Bone and Joint Surgery' },
    { name: 'Gynecology', code: 'GYNEC', description: 'Women Healthcare and Maternity' },
    { name: 'Dermatology', code: 'DERMA', description: 'Skin & Allergy Care' },
    { name: 'ENT', code: 'ENT', description: 'Ear, Nose & Throat Surgery' },
    { name: 'Emergency', code: 'EMERGENCY', description: '24x7 Resuscitation & Trauma Care' },
  ];

  const deptMap: Record<string, any> = {};
  for (const d of departmentsData) {
    const created = await prisma.department.create({ data: d });
    deptMap[d.code] = created;
  }

  // 3. Create Demo Users & Staff Profiles for All 10 Roles
  const defaultPassword = hashPassword('password123');

  const users = [
    { email: 'admin@auracare.com', name: 'Super Admin User', role: 'SUPER_ADMIN' },
    { email: 'hospadmin@auracare.com', name: 'Rajesh Malhotra', role: 'HOSPITAL_ADMIN' },
    { email: 'receptionist@auracare.com', name: 'Priya Sharma', role: 'RECEPTIONIST' },
    { email: 'dr.sharma@auracare.com', name: 'Dr. Vikram Sharma', role: 'DOCTOR', dept: 'GEN_MED', spec: 'General Physician', qual: 'MBBS, MD (Internal Med)', room: 'OPD-101', fee: 500 },
    { email: 'dr.gupta@auracare.com', name: 'Dr. Ananya Gupta', role: 'DOCTOR', dept: 'CARDIO', spec: 'Cardiologist', qual: 'MBBS, DM (Cardiology)', room: 'OPD-204', fee: 1000 },
    { email: 'dr.patel@auracare.com', name: 'Dr. Suresh Patel', role: 'DOCTOR', dept: 'NEPHRO', spec: 'Nephrologist', qual: 'MBBS, MD, DM (Nephrology)', room: 'OPD-302', fee: 900 },
    { email: 'dr.verma@auracare.com', name: 'Dr. Ritu Verma', role: 'DOCTOR', dept: 'PULMO', spec: 'Pulmonologist', qual: 'MBBS, DTCD, DNB', room: 'OPD-105', fee: 700 },
    { email: 'nurse.sunita@auracare.com', name: 'Nurse Sunita Rao', role: 'NURSE', dept: 'EMERGENCY' },
    { email: 'pharmacist.amit@auracare.com', name: 'Amit Kumar', role: 'PHARMACIST' },
    { email: 'lab.tech@auracare.com', name: 'Rohan Deshmukh', role: 'LAB_TECH' },
    { email: 'radiology.tech@auracare.com', name: 'Meena Joshi', role: 'RADIOLOGY_TECH' },
    { email: 'billing.staff@auracare.com', name: 'Sanjay Reddy', role: 'BILLING_STAFF' },
    { email: 'inventory.mgr@auracare.com', name: 'Karan Saxena', role: 'INVENTORY_MANAGER' },
  ];

  const userMap: Record<string, any> = {};
  const doctorMap: Record<string, any> = {};

  for (const u of users) {
    const createdUser = await prisma.user.create({
      data: {
        email: u.email,
        password: defaultPassword,
        name: u.name,
        role: u.role,
        phone: '+91 98765 43210',
      },
    });
    userMap[u.role] = createdUser;

    if (u.role === 'DOCTOR') {
      const doc = await prisma.doctor.create({
        data: {
          userId: createdUser.id,
          departmentId: deptMap[u.dept!].id,
          qualification: u.qual!,
          specialization: u.spec!,
          roomNo: u.room!,
          consultationFee: u.fee!,
          schedule: 'Mon-Sat 09:00 - 17:00',
        },
      });
      doctorMap[u.email] = doc;
    } else {
      await prisma.staff.create({
        data: {
          userId: createdUser.id,
          employeeId: `EMP-${Math.floor(1000 + Math.random() * 9000)}`,
          departmentId: u.dept ? deptMap[u.dept].id : null,
          designation: u.role.replace('_', ' '),
          shift: 'Morning (08:00 - 16:00)',
        },
      });
    }
  }

  // 4. Create 50 Realistic Patients
  const firstNames = ['Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Ayaan', 'Krishna', 'Ishaan', 'Diya', 'Saanvi', 'Ananya', 'Aadhya', 'Pari', 'Anushka', 'Navya', 'Angel', 'Riya', 'Myra'];
  const lastNames = ['Sharma', 'Verma', 'Gupta', 'Patel', 'Kumar', 'Singh', 'Joshi', 'Rao', 'Reddy', 'Mehta', 'Chawla', 'Bhasin', 'Nair', 'Pillai', 'Deshmukh'];
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
  const cities = ['New Delhi', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad'];

  const patients = [];
  for (let i = 1; i <= 50; i++) {
    const fn = firstNames[i % firstNames.length];
    const ln = lastNames[i % lastNames.length];
    const uhid = `HOSP-2026-${String(i).padStart(6, '0')}`;
    const age = 18 + (i * 3) % 65;
    const gender = i % 2 === 0 ? 'Male' : 'Female';
    const bg = bloodGroups[i % bloodGroups.length];
    const city = cities[i % cities.length];

    const p = await prisma.patient.create({
      data: {
        uhid,
        registrationNo: `REG-${202600 + i}`,
        name: `${fn} ${ln}`,
        guardianName: `Guardian of ${fn}`,
        dob: new Date(2026 - age, (i % 12), (i % 28) + 1),
        age,
        gender,
        bloodGroup: bg,
        phone: `+91 98${String(i).padStart(8, '0')}`,
        email: `${fn.toLowerCase()}.${ln.toLowerCase()}@example.com`,
        address: `${10 + i}, Healthcare Colony, sector ${i % 10 + 1}`,
        city,
        state: 'State Admin',
        emergencyContact: `Relative of ${fn}`,
        emergencyPhone: `+91 99${String(i).padStart(8, '0')}`,
        identityDocType: 'Aadhaar Card',
        identityDocNo: `XXXX-XXXX-${4000 + i}`,
        maritalStatus: age > 25 ? 'Married' : 'Single',
        occupation: i % 3 === 0 ? 'Engineer' : i % 3 === 1 ? 'Teacher' : 'Business',
        insuranceProvider: i % 2 === 0 ? 'Star Health Insurance' : 'HDFC ERGO Health',
        policyNo: `POL-2026-${8000 + i}`,
        allergies: i % 5 === 0 ? 'Penicillin Allergy' : i % 8 === 0 ? 'Dust & Latex' : 'None Reported',
        medicalHistory: i % 4 === 0 ? 'History of Type 2 Diabetes' : i % 6 === 0 ? 'Hypertension' : 'No prior chronic conditions',
      },
    });
    patients.push(p);
  }

  // 5. Wards, Rooms & Beds
  const wards = [
    { name: 'General Ward A', code: 'WARD_A', building: 'Block A', floor: '1st Floor', totalBeds: 10 },
    { name: 'Special Private Ward B', code: 'WARD_B', building: 'Block A', floor: '2nd Floor', totalBeds: 6 },
    { name: 'ICU / Critical Care Unit', code: 'ICU', building: 'Block B', floor: '3rd Floor', totalBeds: 4 },
  ];

  const wardMap: Record<string, any> = {};
  const bedList: any[] = [];

  for (const w of wards) {
    const createdWard = await prisma.ward.create({ data: w });
    wardMap[w.code] = createdWard;

    const roomType = w.code === 'ICU' ? 'ICU' : w.code === 'WARD_B' ? 'PRIVATE' : 'GENERAL';
    const price = w.code === 'ICU' ? 5000 : w.code === 'WARD_B' ? 2500 : 1000;

    for (let r = 1; r <= 3; r++) {
      const room = await prisma.room.create({
        data: {
          wardId: createdWard.id,
          roomNumber: `${w.code.split('_')[0]}-${100 + r}`,
          roomType,
          pricePerDay: price,
        },
      });

      for (let b = 1; b <= (w.code === 'ICU' ? 2 : 3); b++) {
        const bedNum = `${room.roomNumber}-B${b}`;
        const statusIndex = (r + b) % 5;
        const statusList = ['AVAILABLE', 'OCCUPIED', 'AVAILABLE', 'CLEANING', 'AVAILABLE'];
        const bed = await prisma.bed.create({
          data: {
            wardId: createdWard.id,
            roomId: room.id,
            bedNumber: bedNum,
            status: statusList[statusIndex],
          },
        });
        bedList.push(bed);
      }
    }
  }

  // 6. Suppliers & Pharmacy Inventory with Batches (FEFO)
  const supplier = await prisma.supplier.create({
    data: {
      name: 'Apex Pharma Distributors',
      contactPerson: 'Ramesh Shah',
      phone: '+91 98200 11223',
      email: 'orders@apexpharma.com',
      address: 'Pharma Hub, Plot 45, Industrial Zone',
      gstNumber: '27AAAAA0000A1Z5',
    },
  });

  const medicinesData = [
    { name: 'Paracetamol 650mg', generic: 'Paracetamol', brand: 'Dolo-650', cat: 'Analgesic', form: 'Tablet', unit: 'Strip', pPrice: 15, sPrice: 30, stock: 500 },
    { name: 'Amoxicillin 500mg', generic: 'Amoxicillin Trihydrate', brand: 'Mox 500', cat: 'Antibiotics', form: 'Capsule', unit: 'Strip', pPrice: 45, sPrice: 85, stock: 350 },
    { name: 'Azithromycin 500mg', generic: 'Azithromycin', brand: 'Azithral 500', cat: 'Antibiotics', form: 'Tablet', unit: 'Strip', pPrice: 60, sPrice: 120, stock: 200 },
    { name: 'Pantoprazole 40mg', generic: 'Pantoprazole', brand: 'Pan-40', cat: 'General', form: 'Tablet', unit: 'Strip', pPrice: 30, sPrice: 70, stock: 400 },
    { name: 'Metformin 500mg', generic: 'Metformin HCl', brand: 'Glycomet 500', cat: 'Diabetic', form: 'Tablet', unit: 'Strip', pPrice: 20, sPrice: 40, stock: 600 },
    { name: 'Amlodipine 5mg', generic: 'Amlodipine Besylate', brand: 'Amlokind 5', cat: 'Cardiac', form: 'Tablet', unit: 'Strip', pPrice: 10, sPrice: 25, stock: 300 },
    { name: 'Telmisartan 40mg', generic: 'Telmisartan', brand: 'Telmikind 40', cat: 'Cardiac', form: 'Tablet', unit: 'Strip', pPrice: 25, sPrice: 55, stock: 250 },
    { name: 'Cetirizine 10mg', generic: 'Cetirizine Dihydrochloride', brand: 'Cetzine', cat: 'Allergy', form: 'Tablet', unit: 'Strip', pPrice: 8, sPrice: 18, stock: 450 },
    { name: 'Ibuprofen 400mg', generic: 'Ibuprofen', brand: 'Brufen 400', cat: 'Analgesic', form: 'Tablet', unit: 'Strip', pPrice: 12, sPrice: 28, stock: 300 },
    { name: 'Ondansetron 4mg', generic: 'Ondansetron', brand: 'Emset 4', cat: 'General', form: 'Tablet', unit: 'Strip', pPrice: 18, sPrice: 42, stock: 180 },
  ];

  const medicineList = [];
  for (const m of medicinesData) {
    const med = await prisma.medicine.create({
      data: {
        name: m.name,
        genericName: m.generic,
        brand: m.brand,
        category: m.cat,
        manufacturer: 'Apex Labs',
        strength: m.name.split(' ')[1] || '500mg',
        dosageForm: m.form,
        unit: m.unit,
        purchasePrice: m.pPrice,
        sellingPrice: m.sPrice,
        totalStock: m.stock,
      },
    });
    medicineList.push(med);

    // Create Batches with FEFO expiry tracking
    await prisma.medicineBatch.create({
      data: {
        medicineId: med.id,
        batchNumber: `BATCH-${Math.floor(1000 + Math.random() * 9000)}`,
        mfgDate: new Date(2025, 5, 1),
        expiryDate: new Date(2027, 11, 31),
        purchasePrice: m.pPrice,
        sellingPrice: m.sPrice,
        initialQty: m.stock,
        currentQty: m.stock,
        supplierId: supplier.id,
      },
    });
  }

  // 7. General Inventory Items
  const inventoryItemsData = [
    { code: 'SUP-001', name: 'Surgical Gloves (Size 7.5)', cat: 'Surgical Supplies', unit: 'Box', stock: 120 },
    { code: 'SUP-002', name: 'Disposable Syringes 5ml', cat: 'Consumables', unit: 'Box', stock: 250 },
    { code: 'SUP-003', name: 'N95 Respirator Masks', cat: 'PPE', unit: 'Pack', stock: 80 },
    { code: 'SUP-004', name: 'IV Cannula 20G', cat: 'Consumables', unit: 'Box', stock: 150 },
    { code: 'SUP-005', name: 'Cotton Absorbent Roll 500g', cat: 'Consumables', unit: 'Roll', stock: 60 },
  ];

  for (const item of inventoryItemsData) {
    await prisma.inventoryItem.create({
      data: {
        itemCode: item.code,
        name: item.name,
        category: item.cat,
        unit: item.unit,
        totalStock: item.stock,
        location: 'Central Store - Rack A',
      },
    });
  }

  // 8. Laboratory Test Catalog
  const labTests = [
    { code: 'LAB-CBC', name: 'Complete Blood Count (CBC)', cat: 'Hematology', sample: 'Blood (EDTA)', range: '4.5 - 11.0 x10^3/uL', unit: 'x10^3/uL', price: 350 },
    { code: 'LAB-KFT', name: 'Kidney Function Test (KFT)', cat: 'Biochemistry', sample: 'Serum', range: 'Urea: 15-40, Creatinine: 0.6-1.2', unit: 'mg/dL', price: 750 },
    { code: 'LAB-LFT', name: 'Liver Function Test (LFT)', cat: 'Biochemistry', sample: 'Serum', range: 'Bilirubin: 0.2-1.2, SGOT: 10-40', unit: 'U/L', price: 800 },
    { code: 'LAB-FBS', name: 'Fasting Blood Sugar (FBS)', cat: 'Biochemistry', sample: 'Fluoride Plasma', range: '70 - 99', unit: 'mg/dL', price: 150 },
    { code: 'LAB-URINE', name: 'Urine Routine & Microscopy', cat: 'Urine', sample: 'Clean Catch Urine', range: 'Normal', unit: 'Nil', price: 200 },
    { code: 'LAB-THYROID', name: 'Thyroid Profile (T3, T4, TSH)', cat: 'Biochemistry', sample: 'Serum', range: 'TSH: 0.4 - 4.2', unit: 'uIU/mL', price: 650 },
  ];

  const labMap: Record<string, any> = {};
  for (const l of labTests) {
    const createdLab = await prisma.labCatalog.create({
      data: {
        testCode: l.code,
        testName: l.name,
        category: l.cat,
        sampleType: l.sample,
        normalRange: l.range,
        unit: l.unit,
        price: l.price,
      },
    });
    labMap[l.code] = createdLab;
  }

  // 9. Radiology Exam Catalog
  const radiologyExams = [
    { code: 'RAD-XRAY-CHEST', name: 'X-Ray Chest PA View', cat: 'X-Ray', price: 400 },
    { code: 'RAD-CT-BRAIN', name: 'CT Scan Brain Plain', cat: 'CT', price: 2500 },
    { code: 'RAD-MRI-KNEE', name: 'MRI Knee Joint', cat: 'MRI', price: 5500 },
    { code: 'RAD-USG-ABD', name: 'Ultrasound Whole Abdomen', cat: 'Ultrasound', price: 1200 },
    { code: 'RAD-ECG', name: '12-Lead Electrocardiogram (ECG)', cat: 'ECG', price: 300 },
  ];

  const radMap: Record<string, any> = {};
  for (const r of radiologyExams) {
    const createdRad = await prisma.radiologyCatalog.create({
      data: {
        examCode: r.code,
        examName: r.name,
        category: r.cat,
        price: r.price,
      },
    });
    radMap[r.code] = createdRad;
  }

  // 10. Appointments, OPD Visits, Consultations & Prescriptions
  const doctorList = Object.values(doctorMap);
  for (let i = 0; i < 15; i++) {
    const patient = patients[i];
    const doc = doctorList[i % doctorList.length];

    const appt = await prisma.appointment.create({
      data: {
        patientId: patient.id,
        departmentId: doc.departmentId,
        doctorId: doc.id,
        date: new Date(),
        timeSlot: '10:30 AM',
        reason: 'Routine checkup and consultation',
        tokenNo: i + 1,
        status: i % 2 === 0 ? 'COMPLETED' : 'WAITING',
      },
    });

    const opd = await prisma.opdVisit.create({
      data: {
        patientId: patient.id,
        departmentId: doc.departmentId,
        doctorId: doc.id,
        tokenNo: i + 1,
        chiefComplaints: 'Mild fever, fatigue, and headache since 2 days',
        status: 'COMPLETED',
      },
    });

    const consultation = await prisma.consultation.create({
      data: {
        opdVisitId: opd.id,
        patientId: patient.id,
        doctorId: doc.id,
        bp: '120/80 mmHg',
        temp: 98.6,
        pulse: 76,
        respRate: 18,
        spo2: 98,
        weight: 68,
        height: 172,
        bmi: 23.0,
        chiefComplaint: 'Fever and muscle pain',
        hpi: 'Patient reports onset of body aches 48 hours ago. No cough or chest pain.',
        pastHistory: 'No major illnesses in past 6 months.',
        examination: 'P/A soft, non-tender. Chest clear. S1 S2 normal.',
        clinicalFindings: 'Mild viral pharyngitis',
        primaryDiagnosis: 'Acute upper respiratory infection',
        icdCodes: 'J06.9',
        followUpDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        status: 'COMPLETED',
      },
    });

    // Digital Prescription
    const rx = await prisma.prescription.create({
      data: {
        consultationId: consultation.id,
        patientId: patient.id,
        doctorId: doc.id,
        notes: 'Take medicines after meals. Drink plenty of warm fluids.',
        status: i % 2 === 0 ? 'DISPENSED' : 'PENDING',
      },
    });

    const med1 = medicineList[0];
    const med2 = medicineList[3];

    await prisma.prescriptionItem.createMany({
      data: [
        {
          prescriptionId: rx.id,
          medicineId: med1.id,
          medicineName: med1.name,
          dosage: '650mg',
          frequency: '1-0-1 (BID)',
          route: 'Oral',
          duration: '5 Days',
          instructions: 'After food',
          quantity: 10,
          dispensedQty: i % 2 === 0 ? 10 : 0,
          status: i % 2 === 0 ? 'DISPENSED' : 'PENDING',
        },
        {
          prescriptionId: rx.id,
          medicineId: med2.id,
          medicineName: med2.name,
          dosage: '40mg',
          frequency: '1-0-0 (QD)',
          route: 'Oral',
          duration: '5 Days',
          instructions: 'Before breakfast',
          quantity: 5,
          dispensedQty: i % 2 === 0 ? 5 : 0,
          status: i % 2 === 0 ? 'DISPENSED' : 'PENDING',
        },
      ],
    });

    // Create Lab Order
    const labOrder = await prisma.labOrder.create({
      data: {
        patientId: patient.id,
        doctorId: doc.id,
        opdVisitId: opd.id,
        priority: 'ROUTINE',
        status: 'VERIFIED',
      },
    });

    await prisma.labResult.create({
      data: {
        labOrderId: labOrder.id,
        labCatalogId: labMap['LAB-CBC'].id,
        testName: 'Complete Blood Count (CBC)',
        resultValue: 'Hemoglobin: 13.5 g/dL, TLC: 7,200 /cu mm, Platelets: 2.5 Lakhs',
        normalRange: '12.0 - 16.0 g/dL',
        unit: 'g/dL',
        enteredBy: 'Rohan Deshmukh (Lab Tech)',
        verifiedBy: 'Dr. Vikram Sharma',
        sampleCollectedAt: new Date(Date.now() - 3600 * 1000),
        verifiedAt: new Date(),
      },
    });

    // Create Radiology Order
    await prisma.radiologyOrder.create({
      data: {
        patientId: patient.id,
        doctorId: doc.id,
        opdVisitId: opd.id,
        examCatalogId: radMap['RAD-XRAY-CHEST'].id,
        examName: 'X-Ray Chest PA View',
        status: 'VERIFIED',
        reportSummary: 'Both lung fields clear. Cardiac shadow normal. Costophrenic angles clear.',
        findings: 'Normal chest radiograph',
        performedBy: 'Meena Joshi (Rad Tech)',
        verifiedBy: 'Dr. Vikram Sharma',
      },
    });

    // Create Invoice & Payment
    const inv = await prisma.invoice.create({
      data: {
        invoiceNumber: `INV-2026-${String(i + 1).padStart(6, '0')}`,
        patientId: patient.id,
        opdVisitId: opd.id,
        totalAmount: doc.consultationFee + 350 + 400,
        payableAmount: doc.consultationFee + 350 + 400,
        paidAmount: doc.consultationFee + 350 + 400,
        dueAmount: 0,
        status: 'PAID',
        generatedBy: 'Priya Sharma (Receptionist)',
      },
    });

    await prisma.invoiceItem.createMany({
      data: [
        { invoiceId: inv.id, serviceType: 'OPD', description: `Consultation Fee (${doc.specialization})`, quantity: 1, unitPrice: doc.consultationFee, totalPrice: doc.consultationFee },
        { invoiceId: inv.id, serviceType: 'LAB', description: 'Complete Blood Count (CBC)', quantity: 1, unitPrice: 350, totalPrice: 350 },
        { invoiceId: inv.id, serviceType: 'RADIOLOGY', description: 'X-Ray Chest PA View', quantity: 1, unitPrice: 400, totalPrice: 400 },
      ],
    });

    await prisma.payment.create({
      data: {
        invoiceId: inv.id,
        patientId: patient.id,
        amount: inv.payableAmount,
        paymentMethod: i % 2 === 0 ? 'UPI' : 'CASH',
        receiptNumber: `REC-2026-${String(i + 1).padStart(6, '0')}`,
        transactionRef: `UPI-REF-${Math.floor(100000 + Math.random() * 900000)}`,
        receivedBy: 'Priya Sharma',
      },
    });
  }

  // 11. IPD Admissions
  const occupiedBeds = bedList.filter((b) => b.status === 'OCCUPIED');
  for (let k = 0; k < Math.min(3, occupiedBeds.length); k++) {
    const bed = occupiedBeds[k];
    const patient = patients[20 + k];
    const doc = doctorList[k % doctorList.length];

    await prisma.bed.update({
      where: { id: bed.id },
      data: { patientId: patient.id },
    });

    const adm = await prisma.ipdAdmission.create({
      data: {
        patientId: patient.id,
        wardId: bed.wardId,
        bedId: bed.id,
        doctorId: doc.id,
        admissionReason: 'Acute Exacerbation of Asthma requiring IV Bronchodilators and O2 Monitoring',
        attendantName: `Family of ${patient.name}`,
        attendantPhone: patient.phone,
        diagnosis: 'Bronchial Asthma in Exacerbation',
        status: 'ADMITTED',
      },
    });

    await prisma.nursingNote.create({
      data: {
        ipdAdmissionId: adm.id,
        nurseId: userMap['NURSE'].id,
        nurseName: 'Nurse Sunita Rao',
        shift: 'Morning Shift',
        note: 'Patient admitted to bed. Oxygen saturation maintained at 97% on 2L O2 via nasal cannula. IV line secured.',
      },
    });

    await prisma.vitalRecord.create({
      data: {
        patientId: patient.id,
        ipdAdmissionId: adm.id,
        temp: 99.2,
        bp: '130/84 mmHg',
        pulse: 88,
        respRate: 22,
        spo2: 97,
        recordedBy: 'Nurse Sunita Rao',
      },
    });
  }

  // 12. Emergency Triages
  await prisma.emergencyTriage.createMany({
    data: [
      {
        patientName: 'Ramesh Gupta',
        gender: 'Male',
        age: 54,
        phone: '+91 98111 22334',
        triageCategory: 'CRITICAL',
        chiefComplaint: 'Severe retrosternal chest pain radiating to left arm with diaphoresis',
        temp: 98.4,
        bp: '160/100 mmHg',
        pulse: 110,
        spo2: 94,
        status: 'UNDER_CARE',
        notes: 'Suspected Acute Coronary Syndrome (STEMI). ECG ordered STAT.',
      },
      {
        patientName: 'Kavita Sundaram',
        gender: 'Female',
        age: 32,
        phone: '+91 98222 33445',
        triageCategory: 'URGENT',
        chiefComplaint: 'High grade fever with chills and vomiting',
        temp: 102.4,
        bp: '110/70 mmHg',
        pulse: 98,
        spo2: 98,
        status: 'TRIAGED',
        notes: 'IV rehydration started.',
      },
    ],
  });

  // 13. Audit Logs & Notifications
  await prisma.auditLog.createMany({
    data: [
      { userName: 'Super Admin User', userRole: 'SUPER_ADMIN', action: 'SYSTEM_INITIALIZATION', module: 'ADMIN', recordId: 'SYS-01', newValue: 'System database initialized' },
      { userName: 'Dr. Vikram Sharma', userRole: 'DOCTOR', action: 'CONSULTATION_CREATED', module: 'OPD', recordId: 'OPD-101', newValue: 'Consultation completed for HOSP-2026-000001' },
      { userName: 'Amit Kumar', userRole: 'PHARMACIST', action: 'MEDICINE_DISPENSED', module: 'PHARMACY', recordId: 'RX-101', newValue: 'Dispensed Paracetamol & Pantoprazole via FEFO' },
    ],
  });

  await prisma.notification.createMany({
    data: [
      { recipientRole: 'ALL', title: 'AuraCare HMS Initialized', message: 'Welcome to AuraCare HMS v1.0. All departments are operational.', type: 'INFO' },
      { recipientRole: 'DOCTOR', title: 'New Lab Result Ready', message: 'CBC report verified for patient Aarav Sharma (HOSP-2026-000001)', type: 'INFO' },
      { recipientRole: 'INVENTORY_MANAGER', title: 'Low Stock Warning', message: 'Cotton Absorbent Roll 500g has reached reorder threshold (60 units remaining)', type: 'WARNING' },
    ],
  });

  console.log('✅ AuraCare HMS Database successfully seeded!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
