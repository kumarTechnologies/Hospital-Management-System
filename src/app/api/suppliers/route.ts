import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const suppliers = await prisma.supplier.findMany({
      include: {
        purchaseOrders: true,
        batches: true,
      },
      orderBy: { name: 'asc' },
    });

    const purchaseOrders = await prisma.purchaseOrder.findMany({
      include: { supplier: true },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ suppliers, purchaseOrders });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const { action, name, contactPerson, phone, email, address, gstNumber, paymentTerms, supplierId, totalAmount, expectedDate } = await req.json();

    if (action === 'CREATE_SUPPLIER') {
      const supplier = await prisma.supplier.create({
        data: {
          name,
          contactPerson,
          phone,
          email,
          address,
          gstNumber,
          paymentTerms: paymentTerms || 'NET 30',
        },
      });
      return NextResponse.json({ success: true, supplier });
    }

    if (action === 'CREATE_PO') {
      const count = await prisma.purchaseOrder.count();
      const poNumber = `PO-2026-${String(count + 1).padStart(4, '0')}`;

      const po = await prisma.purchaseOrder.create({
        data: {
          poNumber,
          supplierId,
          totalAmount: parseFloat(totalAmount || '0'),
          expectedDate: expectedDate ? new Date(expectedDate) : null,
          createdBy: session.name,
          status: 'SENT',
        },
      });
      return NextResponse.json({ success: true, purchaseOrder: po });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
