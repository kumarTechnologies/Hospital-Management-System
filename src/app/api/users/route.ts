import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession, hashPassword } from '@/lib/auth';
import { logAuditEvent } from '@/lib/audit';

export async function GET() {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        phone: true,
        active: true,
        createdAt: true,
        doctorProfile: { include: { department: true } },
        staffProfile: { include: { department: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    const departments = await prisma.department.findMany({ where: { active: true } });

    return NextResponse.json({ users, departments });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session || (session.role !== 'SUPER_ADMIN' && session.role !== 'HOSPITAL_ADMIN')) {
      return NextResponse.json({ error: 'Unauthorized: Requires Admin privileges' }, { status: 403 });
    }

    const { email, password, name, role, phone, departmentId, qualification, specialization, roomNo, fee } = await req.json();

    const existing = await prisma.user.findUnique({ where: { email: email.toLowerCase().trim() } });
    if (existing) {
      return NextResponse.json({ error: 'User with this email already exists' }, { status: 400 });
    }

    const user = await prisma.user.create({
      data: {
        email: email.toLowerCase().trim(),
        password: hashPassword(password || 'password123'),
        name,
        role,
        phone,
      },
    });

    if (role === 'DOCTOR' && departmentId) {
      await prisma.doctor.create({
        data: {
          userId: user.id,
          departmentId,
          qualification: qualification || 'MBBS',
          specialization: specialization || 'General Physician',
          roomNo: roomNo || 'OPD-101',
          consultationFee: parseFloat(fee || '500'),
        },
      });
    } else if (departmentId) {
      await prisma.staff.create({
        data: {
          userId: user.id,
          employeeId: `EMP-${Math.floor(1000 + Math.random() * 9000)}`,
          departmentId,
          designation: role.replace('_', ' '),
        },
      });
    }

    await logAuditEvent({
      userId: session.userId,
      userName: session.name,
      userRole: session.role,
      action: 'USER_CREATED',
      module: 'USERS',
      recordId: user.id,
      newValue: `Created staff user ${user.name} (${user.role})`,
    });

    return NextResponse.json({ success: true, user });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session || (session.role !== 'SUPER_ADMIN' && session.role !== 'HOSPITAL_ADMIN')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const { userId, active, role } = await req.json();

    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        active: active !== undefined ? active : undefined,
        role: role || undefined,
      },
    });

    return NextResponse.json({ success: true, user });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
