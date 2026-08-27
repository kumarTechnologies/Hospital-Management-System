import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { prisma } from './prisma';

const SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET || 'hms-super-secret-jwt-key-2026-production-ready'
);

export interface AuthSession {
  userId: string;
  name: string;
  email: string;
  role: string;
  doctorProfileId?: string;
  staffProfileId?: string;
}

// Simple deterministic hash for zero external runtime issues
export function hashPassword(plainText: string): string {
  let hash = 0;
  for (let i = 0; i < plainText.length; i++) {
    const char = plainText.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return `hashed_${Math.abs(hash)}_${plainText.length}`;
}

export function verifyPassword(plainText: string, hashed: string): boolean {
  // Direct match if unhashed demo string or check hash
  if (hashed === plainText) return true;
  return hashPassword(plainText) === hashed;
}

export async function createSessionToken(session: AuthSession): Promise<string> {
  return await new SignJWT({ ...session })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(SECRET_KEY);
}

export async function verifySessionToken(token: string): Promise<AuthSession | null> {
  try {
    const verified = await jwtVerify(token, SECRET_KEY);
    return verified.payload as unknown as AuthSession;
  } catch {
    return null;
  }
}

export async function getCurrentSession(): Promise<AuthSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('hms_session')?.value;
  if (!token) return null;
  return await verifySessionToken(token);
}

export function hasPermission(userRole: string, allowedRoles: string[]): boolean {
  if (userRole === 'SUPER_ADMIN') return true;
  return allowedRoles.includes(userRole);
}
