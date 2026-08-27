import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';
import { logAuditEvent } from '@/lib/audit';

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const items = await prisma.inventoryItem.findMany({
      orderBy: { name: 'asc' },
    });

    const transactions = await prisma.stockTransaction.findMany({
      include: { inventoryItem: true, medicine: true },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    return NextResponse.json({ items, transactions });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const { action, itemCode, name, category, unit, minStockAlert, initialStock, location, itemId, type, quantity, notes } = await req.json();

    if (action === 'CREATE_ITEM') {
      const item = await prisma.inventoryItem.create({
        data: {
          itemCode,
          name,
          category,
          unit: unit || 'Pcs',
          minStockAlert: parseInt(minStockAlert || '20', 10),
          totalStock: parseInt(initialStock || '0', 10),
          location,
        },
      });

      await logAuditEvent({
        userId: session.userId,
        userName: session.name,
        userRole: session.role,
        action: 'INVENTORY_ITEM_CREATED',
        module: 'INVENTORY',
        recordId: item.id,
        newValue: `Created inventory item ${item.name}`,
      });

      return NextResponse.json({ success: true, item });
    }

    if (action === 'STOCK_ADJUSTMENT') {
      const qty = parseInt(quantity, 10);
      const item = await prisma.inventoryItem.findUnique({ where: { id: itemId } });

      if (!item) return NextResponse.json({ error: 'Item not found' }, { status: 404 });

      const newStock = type === 'ISSUE' || type === 'DAMAGED'
        ? Math.max(0, item.totalStock - qty)
        : item.totalStock + qty;

      await prisma.inventoryItem.update({
        where: { id: itemId },
        data: { totalStock: newStock },
      });

      const tx = await prisma.stockTransaction.create({
        data: {
          type,
          inventoryItemId: itemId,
          quantity: qty,
          performedBy: session.name,
          notes,
        },
      });

      return NextResponse.json({ success: true, transaction: tx, newStock });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
