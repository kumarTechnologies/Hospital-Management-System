import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';
import { logAuditEvent } from '@/lib/audit';

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const body = await req.json();
    const {
      opdVisitId,
      patientId,
      doctorId,
      bp,
      temp,
      pulse,
      respRate,
      spo2,
      weight,
      height,
      bmi,
      chiefComplaint,
      hpi,
      pastHistory,
      familyHistory,
      examination,
      clinicalFindings,
      primaryDiagnosis,
      secondaryDiagnosis,
      icdCodes,
      followUpDate,
      followUpNotes,
      medicines, // Array of { medicineId, medicineName, dosage, frequency, route, duration, instructions, quantity }
      labTestIds, // Array of LabCatalog IDs
      radiologyExamIds, // Array of RadiologyCatalog IDs
    } = body;

    // Create Consultation
    const consultation = await prisma.consultation.create({
      data: {
        opdVisitId: opdVisitId || null,
        patientId,
        doctorId,
        bp,
        temp: temp ? parseFloat(temp) : null,
        pulse: pulse ? parseInt(pulse, 10) : null,
        respRate: respRate ? parseInt(respRate, 10) : null,
        spo2: spo2 ? parseInt(spo2, 10) : null,
        weight: weight ? parseFloat(weight) : null,
        height: height ? parseFloat(height) : null,
        bmi: bmi ? parseFloat(bmi) : null,
        chiefComplaint: chiefComplaint || 'Consultation',
        hpi,
        pastHistory,
        familyHistory,
        examination,
        clinicalFindings,
        primaryDiagnosis,
        secondaryDiagnosis,
        icdCodes,
        followUpDate: followUpDate ? new Date(followUpDate) : null,
        followUpNotes,
        status: 'COMPLETED',
      },
    });

    if (opdVisitId) {
      await prisma.opdVisit.update({
        where: { id: opdVisitId },
        data: { status: 'COMPLETED' },
      });
    }

    // Prescription & Items
    if (medicines && medicines.length > 0) {
      const rx = await prisma.prescription.create({
        data: {
          consultationId: consultation.id,
          patientId,
          doctorId,
          notes: followUpNotes,
          status: 'PENDING',
        },
      });

      await prisma.prescriptionItem.createMany({
        data: medicines.map((m: any) => ({
          prescriptionId: rx.id,
          medicineId: m.medicineId || null,
          medicineName: m.medicineName,
          dosage: m.dosage || '500mg',
          frequency: m.frequency || '1-0-1',
          route: m.route || 'Oral',
          duration: m.duration || '5 Days',
          instructions: m.instructions || 'After meals',
          quantity: parseInt(m.quantity || '10', 10),
          status: 'PENDING',
        })),
      });

      // Notification for Pharmacists
      await prisma.notification.create({
        data: {
          recipientRole: 'PHARMACIST',
          title: 'New Prescription Queued',
          message: `New digital prescription generated for consultation #${consultation.id.slice(0, 8)}`,
          type: 'INFO',
        },
      });
    }

    // Lab Orders
    if (labTestIds && labTestIds.length > 0) {
      const labOrder = await prisma.labOrder.create({
        data: {
          patientId,
          doctorId,
          opdVisitId: opdVisitId || null,
          priority: 'ROUTINE',
          status: 'ORDERED',
        },
      });

      for (const labCatId of labTestIds) {
        const labItem = await prisma.labCatalog.findUnique({ where: { id: labCatId } });
        if (labItem) {
          await prisma.labResult.create({
            data: {
              labOrderId: labOrder.id,
              labCatalogId: labItem.id,
              testName: labItem.testName,
              resultValue: 'Pending Result',
              normalRange: labItem.normalRange,
              unit: labItem.unit,
            },
          });
        }
      }

      await prisma.notification.create({
        data: {
          recipientRole: 'LAB_TECH',
          title: 'New Lab Test Order',
          message: `Doctor ordered ${labTestIds.length} laboratory test(s)`,
          type: 'INFO',
        },
      });
    }

    // Radiology Orders
    if (radiologyExamIds && radiologyExamIds.length > 0) {
      for (const radCatId of radiologyExamIds) {
        const radItem = await prisma.radiologyCatalog.findUnique({ where: { id: radCatId } });
        if (radItem) {
          await prisma.radiologyOrder.create({
            data: {
              patientId,
              doctorId,
              opdVisitId: opdVisitId || null,
              examCatalogId: radItem.id,
              examName: radItem.examName,
              status: 'ORDERED',
            },
          });
        }
      }

      await prisma.notification.create({
        data: {
          recipientRole: 'RADIOLOGY_TECH',
          title: 'New Radiology Scan Order',
          message: `Doctor ordered imaging examination`,
          type: 'INFO',
        },
      });
    }

    await logAuditEvent({
      userId: session.userId,
      userName: session.name,
      userRole: session.role,
      action: 'CONSULTATION_COMPLETED',
      module: 'OPD',
      recordId: consultation.id,
      newValue: `Diagnosis: ${primaryDiagnosis}`,
    });

    return NextResponse.json({ success: true, consultation });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
