import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';
import { logAuditEvent } from '@/lib/audit';

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const orders = await prisma.radiologyOrder.findMany({
      include: {
        patient: true,
        examCatalog: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    const catalog = await prisma.radiologyCatalog.findMany({
      where: { active: true },
      orderBy: { category: 'asc' },
    });

    return NextResponse.json({ orders, catalog });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const { action, orderId, scheduledAt, reportSummary, findings, imageUrlsJson, examCode, examName, category, price } = await req.json();

    if (action === 'CREATE_CATALOG') {
      const item = await prisma.radiologyCatalog.create({
        data: {
          examCode,
          examName,
          category,
          price: parseFloat(price),
        },
      });
      return NextResponse.json({ success: true, item });
    }

    if (action === 'SCHEDULE') {
      const order = await prisma.radiologyOrder.update({
        where: { id: orderId },
        data: {
          status: 'SCHEDULED',
          scheduledAt: scheduledAt ? new Date(scheduledAt) : new Date(),
        },
      });
      return NextResponse.json({ success: true, order });
    }

    if (action === 'ENTER_FINDINGS') {
      const order = await prisma.radiologyOrder.update({
        where: { id: orderId },
        data: {
          status: 'VERIFIED',
          reportSummary,
          findings,
          imageUrlsJson,
          performedBy: session.name,
          verifiedBy: session.name,
        },
      });

      await logAuditEvent({
        userId: session.userId,
        userName: session.name,
        userRole: session.role,
        action: 'RADIOLOGY_REPORT_VERIFIED',
        module: 'RADIOLOGY',
        recordId: orderId,
        newValue: `Verified findings for ${order.examName}`,
      });

      return NextResponse.json({ success: true, order });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
