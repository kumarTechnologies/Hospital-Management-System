import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createSessionToken } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { targetRole } = await req.json();

    if (!targetRole) {
      return NextResponse.json({ error: 'Target role is required' }, { status: 400 });
    }

    // Find first user with target role
    const user = await prisma.user.findFirst({
      where: { role: targetRole, active: true },
      include: {
        doctorProfile: true,
        staffProfile: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: `No active demo user found for role ${targetRole}` }, { status: 404 });
    }

    const sessionData = {
      userId: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      doctorProfileId: user.doctorProfile?.id,
      staffProfileId: user.staffProfile?.id,
    };

    const token = await createSessionToken(sessionData);

    const res = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

    res.cookies.set('hms_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 86400,
    });

    return res;
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to switch role' }, { status: 500 });
  }
}
