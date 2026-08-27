import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';
import { logAuditEvent } from '@/lib/audit';

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const prescriptions = await prisma.prescription.findMany({
      include: {
        patient: true,
        doctor: { include: { user: true } },
        items: { include: { medicationAdmins: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    const medicines = await prisma.medicine.findMany({
      where: { active: true },
      include: {
        batches: {
          where: { currentQty: { gt: 0 } },
          orderBy: { expiryDate: 'asc' }, // FEFO: First Expiry First Out
        },
      },
      orderBy: { name: 'asc' },
    });

    return NextResponse.json({ prescriptions, medicines });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const { prescriptionId, items } = await req.json(); // items: array of { prescriptionItemId, medicineId, qtyToDispense }

    let grandTotal = 0;
    const dispensedItems = [];

    for (const item of items) {
      const { prescriptionItemId, medicineId, qtyToDispense } = item;
      const qty = parseInt(qtyToDispense || '1', 10);

      // Find available batches using FEFO (First Expiry First Out)
      const batches = await prisma.medicineBatch.findMany({
        where: { medicineId, currentQty: { gt: 0 } },
        orderBy: { expiryDate: 'asc' },
      });

      let remaining = qty;
      let medicineObj = await prisma.medicine.findUnique({ where: { id: medicineId } });

      for (const batch of batches) {
        if (remaining <= 0) break;

        const deduct = Math.min(batch.currentQty, remaining);
        remaining -= deduct;

        // Deduct from batch
        await prisma.medicineBatch.update({
          where: { id: batch.id },
          data: { currentQty: batch.currentQty - deduct },
        });

        // Record Pharmacy Transaction
        const unitPrice = medicineObj?.sellingPrice || batch.sellingPrice;
        const total = deduct * unitPrice;
        grandTotal += total;

        await prisma.pharmacyTransaction.create({
          data: {
            type: 'DISPENSE',
            prescriptionId,
            medicineId,
            batchId: batch.id,
            quantity: deduct,
            unitPrice,
            totalPrice: total,
            dispensedBy: session.name,
          },
        });
      }

      // Update total medicine stock
      if (medicineObj) {
        const newTotalStock = Math.max(0, medicineObj.totalStock - qty);
        await prisma.medicine.update({
          where: { id: medicineId },
          data: { totalStock: newTotalStock },
        });

        // Low stock alert check
        if (newTotalStock <= medicineObj.minStockAlert) {
          await prisma.notification.create({
            data: {
              recipientRole: 'INVENTORY_MANAGER',
              title: 'LOW MEDICINE STOCK ALERT',
              message: `Stock for ${medicineObj.name} is low (${newTotalStock} ${medicineObj.unit} remaining)`,
              type: 'WARNING',
            },
          });
        }
      }

      // Update prescription item status
      if (prescriptionItemId) {
        await prisma.prescriptionItem.update({
          where: { id: prescriptionItemId },
          data: {
            dispensedQty: { increment: qty },
            status: 'DISPENSED',
          },
        });
      }

      dispensedItems.push({ medicineId, qty });
    }

    // Update Prescription status to DISPENSED
    if (prescriptionId) {
      await prisma.prescription.update({
        where: { id: prescriptionId },
        data: { status: 'DISPENSED' },
      });
    }

    await logAuditEvent({
      userId: session.userId,
      userName: session.name,
      userRole: session.role,
      action: 'MEDICINE_DISPENSED_FEFO',
      module: 'PHARMACY',
      recordId: prescriptionId || 'MANUAL_DISPENSE',
      newValue: `Dispensed ${items.length} item(s) totalling ₹${grandTotal.toFixed(2)}`,
    });

    return NextResponse.json({ success: true, grandTotal });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
