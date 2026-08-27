import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';
import { logAuditEvent } from '@/lib/audit';

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const triages = await prisma.emergencyTriage.findMany({
      orderBy: { arrivalTime: 'desc' },
    });

    const doctors = await prisma.doctor.findMany({
      where: { active: true },
      include: { user: true, department: true },
    });

    return NextResponse.json({ triages, doctors });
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
      patientName,
      gender,
      age,
      phone,
      triageCategory,
      chiefComplaint,
      temp,
      bp,
      pulse,
      spo2,
      assignedDoctorId,
      notes,
    } = await req.json();

    const triage = await prisma.emergencyTriage.create({
      data: {
        patientId: patientId || null,
        patientName,
        gender: gender || 'Male',
        age: parseInt(age || '30', 10),
        phone,
        triageCategory: triageCategory || 'URGENT',
        chiefComplaint,
        temp: temp ? parseFloat(temp) : null,
        bp,
        pulse: pulse ? parseInt(pulse, 10) : null,
        spo2: spo2 ? parseInt(spo2, 10) : null,
        assignedDoctorId: assignedDoctorId || null,
        notes,
        status: 'TRIAGED',
      },
    });

    if (triageCategory === 'CRITICAL') {
      await prisma.notification.create({
        data: {
          recipientRole: 'DOCTOR',
          title: 'CRITICAL EMERGENCY ALERT',
          message: `CRITICAL Triage Patient: ${patientName} - ${chiefComplaint}`,
          type: 'CRITICAL',
        },
      });
    }

    await logAuditEvent({
      userId: session.userId,
      userName: session.name,
      userRole: session.role,
      action: 'EMERGENCY_TRIAGE_CREATED',
      module: 'EMERGENCY',
      recordId: triage.id,
      newValue: `Emergency Arrival: ${patientName} (${triageCategory})`,
    });

    return NextResponse.json({ success: true, triage });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const { id, status, notes } = await req.json();

    const updated = await prisma.emergencyTriage.update({
      where: { id },
      data: {
        status,
        notes: notes || undefined,
      },
    });

    return NextResponse.json({ success: true, triage: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
