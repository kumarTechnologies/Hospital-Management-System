import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const { id } = await params;

    const patient = await prisma.patient.findFirst({
      where: {
        OR: [{ id }, { uhid: id }],
      },
      include: {
        documents: { orderBy: { createdAt: 'desc' } },
        opdVisits: {
          include: {
            doctor: { include: { user: true, department: true } },
            consultation: { include: { prescription: { include: { items: true } } } },
          },
          orderBy: { createdAt: 'desc' },
        },
        ipdAdmissions: {
          include: {
            ward: true,
            bed: { include: { room: true } },
            doctor: { include: { user: true } },
            nursingNotes: { orderBy: { recordedAt: 'desc' } },
            vitals: { orderBy: { recordedAt: 'desc' } },
            medications: { orderBy: { administeredAt: 'desc' } },
            dischargeSummary: true,
          },
          orderBy: { createdAt: 'desc' },
        },
        labOrders: {
          include: { results: { include: { labCatalog: true } } },
          orderBy: { createdAt: 'desc' },
        },
        radiologyOrders: {
          include: { examCatalog: true },
          orderBy: { createdAt: 'desc' },
        },
        prescriptions: {
          include: { doctor: { include: { user: true } }, items: true },
          orderBy: { createdAt: 'desc' },
        },
        invoices: {
          include: { items: true, payments: true },
          orderBy: { createdAt: 'desc' },
        },
        payments: { orderBy: { createdAt: 'desc' } },
        claims: { orderBy: { submittedAt: 'desc' } },
      },
    });

    if (!patient) {
      return NextResponse.json({ error: 'Patient not found' }, { status: 404 });
    }

    return NextResponse.json({ patient });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
