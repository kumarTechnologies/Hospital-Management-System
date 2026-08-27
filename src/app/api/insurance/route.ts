import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';
import { logAuditEvent } from '@/lib/audit';

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const claims = await prisma.insuranceClaim.findMany({
      include: {
        patient: true,
        invoice: true,
      },
      orderBy: { submittedAt: 'desc' },
    });

    return NextResponse.json({ claims });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const { action, patientId, invoiceId, insuranceCompany, policyNumber, tpaName, claimedAmount, claimId, status, approvedAmount, remarks } = await req.json();

    if (action === 'CREATE_CLAIM') {
      const count = await prisma.insuranceClaim.count();
      const claimNumber = `CLM-2026-${String(count + 1).padStart(4, '0')}`;

      const claim = await prisma.insuranceClaim.create({
        data: {
          claimNumber,
          patientId,
          invoiceId,
          insuranceCompany,
          policyNumber,
          tpaName,
          claimedAmount: parseFloat(claimedAmount),
          status: 'SUBMITTED',
        },
      });
      return NextResponse.json({ success: true, claim });
    }

    if (action === 'UPDATE_STATUS') {
      const claim = await prisma.insuranceClaim.update({
        where: { id: claimId },
        data: {
          status,
          approvedAmount: approvedAmount ? parseFloat(approvedAmount) : undefined,
          remarks,
        },
      });

      await logAuditEvent({
        userId: session.userId,
        userName: session.name,
        userRole: session.role,
        action: 'INSURANCE_CLAIM_UPDATED',
        module: 'INSURANCE',
        recordId: claim.id,
        newValue: `Claim #${claim.claimNumber} status updated to ${status}`,
      });

      return NextResponse.json({ success: true, claim });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
