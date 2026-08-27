import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';

export async function GET(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const moduleName = searchParams.get('module') || 'OPD';

    const queue = await prisma.queueToken.findMany({
      where: { module: moduleName },
      orderBy: { createdAt: 'asc' },
    });

    return NextResponse.json({ queue });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const { tokenId, action } = await req.json(); // action: CALL_NEXT, COMPLETE, CANCEL

    if (action === 'CALL_NEXT') {
      const token = await prisma.queueToken.update({
        where: { id: tokenId },
        data: {
          status: 'IN_PROGRESS',
          calledAt: new Date(),
        },
      });
      return NextResponse.json({ success: true, token });
    }

    if (action === 'COMPLETE') {
      const token = await prisma.queueToken.update({
        where: { id: tokenId },
        data: { status: 'COMPLETED' },
      });
      return NextResponse.json({ success: true, token });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
