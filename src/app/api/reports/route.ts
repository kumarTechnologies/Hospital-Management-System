import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const [
      totalPatients,
      opdCount,
      ipdCount,
      emergencyCount,
      todayAppointments,
      pendingLabOrders,
      pendingRadOrders,
      pendingPharmacy,
      totalRevenue,
      pendingPayments,
      totalBeds,
      occupiedBeds,
      lowStockMeds,
    ] = await Promise.all([
      prisma.patient.count(),
      prisma.opdVisit.count(),
      prisma.ipdAdmission.count({ where: { status: 'ADMITTED' } }),
      prisma.emergencyTriage.count(),
      prisma.appointment.count({ where: { status: 'SCHEDULED' } }),
      prisma.labOrder.count({ where: { status: 'ORDERED' } }),
      prisma.radiologyOrder.count({ where: { status: 'ORDERED' } }),
      prisma.prescription.count({ where: { status: 'PENDING' } }),
      prisma.payment.aggregate({ _sum: { amount: true } }),
      prisma.invoice.aggregate({ _sum: { dueAmount: true } }),
      prisma.bed.count(),
      prisma.bed.count({ where: { status: 'OCCUPIED' } }),
      prisma.medicine.findMany({
        where: { totalStock: { lte: 50 } },
        take: 10,
      }),
    ]);

    const departmentStats = await prisma.department.findMany({
      include: {
        _count: {
          select: { doctors: true },
        },
      },
    });

    return NextResponse.json({
      stats: {
        totalPatients,
        opdCount,
        ipdCount,
        emergencyCount,
        todayAppointments,
        pendingLabOrders,
        pendingRadOrders,
        pendingPharmacy,
        revenue: totalRevenue._sum.amount || 0,
        pendingPayments: pendingPayments._sum.dueAmount || 0,
        totalBeds,
        occupiedBeds,
        availableBeds: Math.max(0, totalBeds - occupiedBeds),
      },
      lowStockMeds,
      departmentStats,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
