import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';
import { logAuditEvent } from '@/lib/audit';

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const { type, ipdAdmissionId, patientId, note, shift, temp, bp, pulse, respRate, spo2, medicineName, dosage } = await req.json();

    if (type === 'NOTE') {
      const created = await prisma.nursingNote.create({
        data: {
          ipdAdmissionId,
          nurseId: session.userId,
          nurseName: session.name,
          shift: shift || 'General Shift',
          note,
        },
      });
      return NextResponse.json({ success: true, note: created });
    }

    if (type === 'VITALS') {
      const created = await prisma.vitalRecord.create({
        data: {
          patientId,
          ipdAdmissionId,
          temp: parseFloat(temp || '98.6'),
          bp: bp || '120/80',
          pulse: parseInt(pulse || '72', 10),
          respRate: parseInt(respRate || '18', 10),
          spo2: parseInt(spo2 || '98', 10),
          recordedBy: session.name,
        },
      });
      return NextResponse.json({ success: true, vitals: created });
    }

    if (type === 'MAR') {
      const created = await prisma.medicationAdministration.create({
        data: {
          ipdAdmissionId,
          medicineName,
          dosage,
          administeredBy: session.name,
          status: 'GIVEN',
        },
      });
      return NextResponse.json({ success: true, mar: created });
    }

    return NextResponse.json({ error: 'Invalid type specified' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
