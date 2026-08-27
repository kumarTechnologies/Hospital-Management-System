import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';
import { logAuditEvent } from '@/lib/audit';

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const orders = await prisma.labOrder.findMany({
      include: {
        patient: true,
        results: { include: { labCatalog: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    const catalog = await prisma.labCatalog.findMany({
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

    const { action, orderId, resultId, resultValue, isAbnormal, notes, testCode, testName, category, sampleType, normalRange, unit, price } = await req.json();

    if (action === 'CREATE_CATALOG') {
      const item = await prisma.labCatalog.create({
        data: {
          testCode,
          testName,
          category,
          sampleType,
          normalRange,
          unit,
          price: parseFloat(price),
        },
      });
      return NextResponse.json({ success: true, item });
    }

    if (action === 'COLLECT_SAMPLE') {
      const order = await prisma.labOrder.update({
        where: { id: orderId },
        data: { status: 'SAMPLE_COLLECTED' },
      });
      await prisma.labResult.updateMany({
        where: { labOrderId: orderId },
        data: { sampleCollectedAt: new Date() },
      });
      return NextResponse.json({ success: true, order });
    }

    if (action === 'ENTER_RESULT') {
      const res = await prisma.labResult.update({
        where: { id: resultId },
        data: {
          resultValue,
          isAbnormal: !!isAbnormal,
          notes,
          enteredBy: session.name,
        },
      });
      await prisma.labOrder.update({
        where: { id: res.labOrderId },
        data: { status: 'RESULT_READY' },
      });
      return NextResponse.json({ success: true, result: res });
    }

    if (action === 'VERIFY_ORDER') {
      const order = await prisma.labOrder.update({
        where: { id: orderId },
        data: { status: 'VERIFIED' },
      });
      await prisma.labResult.updateMany({
        where: { labOrderId: orderId },
        data: { verifiedBy: session.name, verifiedAt: new Date() },
      });

      await logAuditEvent({
        userId: session.userId,
        userName: session.name,
        userRole: session.role,
        action: 'LAB_RESULT_VERIFIED',
        module: 'LAB',
        recordId: orderId,
        newValue: `Verified lab order #${orderId.slice(0, 8)}`,
      });

      return NextResponse.json({ success: true, order });
    }

    return NextResponse.json({ error: 'Invalid lab action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
