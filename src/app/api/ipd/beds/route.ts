import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';
import { logAuditEvent } from '@/lib/audit';

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const wards = await prisma.ward.findMany({
      include: {
        rooms: {
          include: {
            beds: {
              include: {
                patient: true,
              },
            },
          },
        },
      },
    });

    return NextResponse.json({ wards });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const { bedId, status, patientId } = await req.json();

    const updated = await prisma.bed.update({
      where: { id: bedId },
      data: {
        status,
        patientId: status === 'AVAILABLE' ? null : patientId || undefined,
      },
    });

    await logAuditEvent({
      userId: session.userId,
      userName: session.name,
      userRole: session.role,
      action: 'BED_STATUS_UPDATED',
      module: 'IPD',
      recordId: bedId,
      newValue: `Bed ${updated.bedNumber} changed to ${status}`,
    });

    return NextResponse.json({ success: true, bed: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
