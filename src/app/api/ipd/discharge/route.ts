import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';
import { logAuditEvent } from '@/lib/audit';

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const {
      ipdAdmissionId,
      patientId,
      doctorId,
      admissionDiagnosis,
      finalDiagnosis,
      treatmentSummary,
      dischargeCondition,
      medicines,
      followUpDate,
      restrictions,
    } = await req.json();

    const admission = await prisma.ipdAdmission.findUnique({
      where: { id: ipdAdmissionId },
    });

    if (!admission) {
      return NextResponse.json({ error: 'Admission record not found' }, { status: 404 });
    }

    // Create Discharge Summary
    const summary = await prisma.dischargeSummary.create({
      data: {
        ipdAdmissionId,
        patientId,
        doctorId,
        admissionDiagnosis: admissionDiagnosis || admission.diagnosis,
        finalDiagnosis: finalDiagnosis || admission.diagnosis,
        treatmentSummary,
        dischargeCondition: dischargeCondition || 'Stable',
        medicinesJson: JSON.stringify(medicines || []),
        followUpDate: followUpDate ? new Date(followUpDate) : null,
        restrictions,
      },
    });

    // Update IPD Admission Status to DISCHARGED
    await prisma.ipdAdmission.update({
      where: { id: ipdAdmissionId },
      data: {
        status: 'DISCHARGED',
        dischargeDate: new Date(),
      },
    });

    // Update Bed Status to CLEANING
    await prisma.bed.update({
      where: { id: admission.bedId },
      data: {
        status: 'CLEANING',
        patientId: null,
      },
    });

    await logAuditEvent({
      userId: session.userId,
      userName: session.name,
      userRole: session.role,
      action: 'PATIENT_DISCHARGED',
      module: 'IPD',
      recordId: summary.id,
      newValue: `Discharged patient from admission #${ipdAdmissionId.slice(0, 8)}`,
    });

    return NextResponse.json({ success: true, dischargeSummary: summary });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
