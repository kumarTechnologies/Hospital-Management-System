import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';
import { logAuditEvent } from '@/lib/audit';

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const admissions = await prisma.ipdAdmission.findMany({
      include: {
        patient: true,
        ward: true,
        bed: { include: { room: true } },
        doctor: { include: { user: true, department: true } },
        dischargeSummary: true,
      },
      orderBy: { admissionDate: 'desc' },
    });

    const wards = await prisma.ward.findMany({
      include: {
        rooms: {
          include: {
            beds: { include: { patient: true } },
          },
        },
      },
    });

    return NextResponse.json({ admissions, wards });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const {
      patientId,
      wardId,
      bedId,
      doctorId,
      admissionReason,
      attendantName,
      attendantPhone,
      insuranceDetails,
      diagnosis,
    } = await req.json();

    // Verify bed availability
    const bed = await prisma.bed.findUnique({ where: { id: bedId } });
    if (!bed || bed.status !== 'AVAILABLE') {
      return NextResponse.json({ error: 'Selected bed is not available' }, { status: 400 });
    }

    // Create admission record
    const admission = await prisma.ipdAdmission.create({
      data: {
        patientId,
        wardId,
        bedId,
        doctorId,
        admissionReason,
        attendantName,
        attendantPhone,
        insuranceDetails,
        diagnosis,
        status: 'ADMITTED',
      },
      include: { patient: true, ward: true, bed: true },
    });

    // Update bed status to OCCUPIED
    await prisma.bed.update({
      where: { id: bedId },
      data: { status: 'OCCUPIED', patientId },
    });

    await logAuditEvent({
      userId: session.userId,
      userName: session.name,
      userRole: session.role,
      action: 'PATIENT_ADMITTED',
      module: 'IPD',
      recordId: admission.id,
      newValue: `Admitted ${admission.patient.name} to Bed ${admission.bed.bedNumber}`,
    });

    return NextResponse.json({ success: true, admission });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
