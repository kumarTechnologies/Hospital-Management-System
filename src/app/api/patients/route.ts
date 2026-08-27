import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentSession } from '@/lib/auth';
import { logAuditEvent } from '@/lib/audit';

export async function GET(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q') || '';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '20', 10);

    const where = query
      ? {
          OR: [
            { name: { contains: query } },
            { uhid: { contains: query } },
            { phone: { contains: query } },
            { registrationNo: { contains: query } },
          ],
        }
      : {};

    const [total, patients] = await Promise.all([
      prisma.patient.count({ where }),
      prisma.patient.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    return NextResponse.json({ patients, total, page, totalPages: Math.ceil(total / limit) });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });

    const body = await req.json();
    const count = await prisma.patient.count();
    const nextNum = count + 1;
    const uhid = `HOSP-2026-${String(nextNum).padStart(6, '0')}`;
    const registrationNo = `REG-${202600 + nextNum}`;

    const patient = await prisma.patient.create({
      data: {
        uhid,
        registrationNo,
        name: body.name,
        guardianName: body.guardianName,
        dob: body.dob ? new Date(body.dob) : null,
        age: parseInt(body.age || '30', 10),
        gender: body.gender || 'Male',
        bloodGroup: body.bloodGroup || 'O+',
        phone: body.phone,
        email: body.email,
        address: body.address,
        city: body.city || 'Hospital City',
        state: body.state || 'Hospital State',
        emergencyContact: body.emergencyContact,
        emergencyPhone: body.emergencyPhone,
        identityDocType: body.identityDocType,
        identityDocNo: body.identityDocNo,
        maritalStatus: body.maritalStatus,
        occupation: body.occupation,
        insuranceProvider: body.insuranceProvider,
        policyNo: body.policyNo,
        allergies: body.allergies,
        medicalHistory: body.medicalHistory,
      },
    });

    await logAuditEvent({
      userId: session.userId,
      userName: session.name,
      userRole: session.role,
      action: 'PATIENT_REGISTERED',
      module: 'PATIENT',
      recordId: patient.id,
      newValue: `Registered patient ${patient.name} (${patient.uhid})`,
    });

    return NextResponse.json({ success: true, patient });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
