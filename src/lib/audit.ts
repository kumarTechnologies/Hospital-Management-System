import { prisma } from './prisma';

export async function logAuditEvent({
  userId,
  userName,
  userRole,
  action,
  module,
  recordId,
  previousValue,
  newValue,
  ipAddress,
}: {
  userId?: string;
  userName: string;
  userRole: string;
  action: string;
  module: string;
  recordId?: string;
  previousValue?: string;
  newValue?: string;
  ipAddress?: string;
}) {
  try {
    await prisma.auditLog.create({
      data: {
        userId: userId || null,
        userName,
        userRole,
        action,
        module,
        recordId: recordId || null,
        previousValue: previousValue || null,
        newValue: newValue || null,
        ipAddress: ipAddress || '127.0.0.1',
      },
    });
  } catch (error) {
    console.error('Failed to create audit log:', error);
  }
}
