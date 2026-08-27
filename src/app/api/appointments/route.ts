import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';
import { logAuditEvent } from '@/lib/audit';

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const appointments = await prisma.appointment.findMany({
      include: {
        patient: true,
        doctor: { include: { user: true, department: true } },
      },
      orderBy: { date: 'desc' },
    });

    const doctors = await prisma.doctor.findMany({
      where: { active: true },
      include: { user: true, department: true },
    });

    return NextResponse.json({ appointments, doctors });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const { patientId, doctorId, departmentId, date, timeSlot, reason } = await req.json();

    const count = await prisma.appointment.count();
    const tokenNo = count + 1;

    const appointment = await prisma.appointment.create({
      data: {
        patientId,
        doctorId,
        departmentId,
        date: new Date(date),
        timeSlot: timeSlot || '09:30 AM',
        reason,
        tokenNo,
        status: 'SCHEDULED',
      },
      include: { patient: true, doctor: { include: { user: true } } },
    });

    await logAuditEvent({
      userId: session.userId,
      userName: session.name,
      userRole: session.role,
      action: 'APPOINTMENT_SCHEDULED',
      module: 'APPOINTMENTS',
      recordId: appointment.id,
      newValue: `Scheduled appointment for ${appointment.patient.name} with ${appointment.doctor.user.name}`,
    });

    return NextResponse.json({ success: true, appointment });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const { id, status } = await req.json();

    const updated = await prisma.appointment.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ success: true, appointment: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
