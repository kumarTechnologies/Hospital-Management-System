import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';
import { logAuditEvent } from '@/lib/audit';

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const visits = await prisma.opdVisit.findMany({
      include: {
        patient: true,
        doctor: { include: { user: true, department: true } },
        consultation: true,
      },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });

    const doctors = await prisma.doctor.findMany({
      where: { active: true },
      include: { user: true, department: true },
    });

    const departments = await prisma.department.findMany({ where: { active: true } });

    return NextResponse.json({ visits, doctors, departments });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const { patientId, doctorId, departmentId, chiefComplaints } = await req.json();

    const todayCount = await prisma.opdVisit.count();
    const tokenNo = todayCount + 1;

    const opdVisit = await prisma.opdVisit.create({
      data: {
        patientId,
        doctorId,
        departmentId,
        tokenNo,
        chiefComplaints,
        status: 'CHECKED_IN',
      },
      include: { patient: true, doctor: { include: { user: true } } },
    });

    // Create Queue Token
    await prisma.queueToken.create({
      data: {
        module: 'OPD',
        tokenNo,
        patientId,
        patientName: opdVisit.patient.name,
        departmentId,
        doctorId,
        status: 'WAITING',
      },
    });

    await logAuditEvent({
      userId: session.userId,
      userName: session.name,
      userRole: session.role,
      action: 'OPD_VISIT_CREATED',
      module: 'OPD',
      recordId: opdVisit.id,
      newValue: `OPD Visit Token #${tokenNo} for ${opdVisit.patient.name}`,
    });

    return NextResponse.json({ success: true, opdVisit });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
