import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';
import { logAuditEvent } from '@/lib/audit';

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const invoices = await prisma.invoice.findMany({
      include: {
        patient: true,
        items: true,
        payments: true,
        claims: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ invoices });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const { action, patientId, opdVisitId, ipdAdmissionId, items, discountAmount, taxAmount, invoiceId, amount, paymentMethod, transactionRef } = await req.json();

    if (action === 'CREATE_INVOICE') {
      const count = await prisma.invoice.count();
      const invoiceNumber = `INV-2026-${String(count + 1).padStart(6, '0')}`;

      let subtotal = 0;
      for (const item of items) {
        subtotal += parseFloat(item.unitPrice) * parseInt(item.quantity || '1', 10);
      }

      const disc = parseFloat(discountAmount || '0');
      const tax = parseFloat(taxAmount || '0');
      const payable = Math.max(0, subtotal - disc + tax);

      const invoice = await prisma.invoice.create({
        data: {
          invoiceNumber,
          patientId,
          opdVisitId: opdVisitId || null,
          ipdAdmissionId: ipdAdmissionId || null,
          totalAmount: subtotal,
          discountAmount: disc,
          taxAmount: tax,
          payableAmount: payable,
          paidAmount: 0,
          dueAmount: payable,
          status: 'UNPAID',
          generatedBy: session.name,
        },
      });

      await prisma.invoiceItem.createMany({
        data: items.map((i: any) => ({
          invoiceId: invoice.id,
          serviceType: i.serviceType || 'OTHER',
          description: i.description,
          quantity: parseInt(i.quantity || '1', 10),
          unitPrice: parseFloat(i.unitPrice),
          totalPrice: parseFloat(i.unitPrice) * parseInt(i.quantity || '1', 10),
        })),
      });

      await logAuditEvent({
        userId: session.userId,
        userName: session.name,
        userRole: session.role,
        action: 'INVOICE_GENERATED',
        module: 'BILLING',
        recordId: invoice.id,
        newValue: `Generated Invoice #${invoice.invoiceNumber} for ₹${payable.toFixed(2)}`,
      });

      return NextResponse.json({ success: true, invoice });
    }

    if (action === 'RECORD_PAYMENT') {
      const inv = await prisma.invoice.findUnique({ where: { id: invoiceId } });
      if (!inv) return NextResponse.json({ error: 'Invoice not found' }, { status: 404 });

      const pAmount = parseFloat(amount);
      const newPaid = inv.paidAmount + pAmount;
      const newDue = Math.max(0, inv.payableAmount - newPaid);
      const newStatus = newDue <= 0 ? 'PAID' : 'PARTIAL';

      const pCount = await prisma.payment.count();
      const receiptNumber = `REC-2026-${String(pCount + 1).padStart(6, '0')}`;

      const payment = await prisma.payment.create({
        data: {
          invoiceId,
          patientId: inv.patientId,
          amount: pAmount,
          paymentMethod: paymentMethod || 'CASH',
          transactionRef,
          receiptNumber,
          receivedBy: session.name,
        },
      });

      await prisma.invoice.update({
        where: { id: invoiceId },
        data: {
          paidAmount: newPaid,
          dueAmount: newDue,
          status: newStatus,
        },
      });

      await logAuditEvent({
        userId: session.userId,
        userName: session.name,
        userRole: session.role,
        action: 'PAYMENT_RECEIVED',
        module: 'BILLING',
        recordId: payment.id,
        newValue: `Received payment of ₹${pAmount.toFixed(2)} via ${paymentMethod} (Receipt #${receiptNumber})`,
      });

      return NextResponse.json({ success: true, payment });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
