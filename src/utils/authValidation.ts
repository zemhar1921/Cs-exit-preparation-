import type { AttemptRecord } from '../types/exam';

export const REQUIRED_SCHOOL_CODE = 'ADUMK';
export const OWNER_EMAIL = 'maleda597@gmail.com';

export function normalizeSchoolCode(raw: string): string {
  return raw.trim().toUpperCase();
}

export function normalizeStudentId(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, '');
}

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function normalizeStudentName(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ');
}

export function buildStudentKey(schoolCode: string, studentId: string): string {
  return `${normalizeSchoolCode(schoolCode)}::${normalizeStudentId(studentId)}`;
}

/**
 * Produces a deterministic, injective Firestore document ID matching ^[a-zA-Z0-9_\-]+$.
 * Example: ("ADUMK", "0083/23") -> "ADUMK--0083-s-23"
 */
export function encodeStudentIndexId(schoolCode: string, studentId: string): string {
  const safeSchool = normalizeSchoolCode(schoolCode).replace(/[^A-Z0-9]/g, '');
  const safeId = normalizeStudentId(studentId)
    .replace(/-/g, '-h-')
    .replace(/\//g, '-s-');
  return `${safeSchool}--${safeId}`;
}

export function isValidSchoolCode(raw: string): boolean {
  return normalizeSchoolCode(raw) === REQUIRED_SCHOOL_CODE;
}

export function isOwnerEmail(email: string | null | undefined, emailVerified = true): boolean {
  if (!email || !emailVerified) return false;
  return normalizeEmail(email) === OWNER_EMAIL;
}

/**
 * Accepts IDs combining digits AND letters/symbols (e.g. 0083/23, CS/0083/23, 1234-24, CS101).
 * Rejects pure numbers (e.g. 123456) and letters-only spelling (e.g. ABCDEF).
 * Requires 3-24 characters.
 */
export function isValidStudentId(raw: string): boolean {
  const normalized = normalizeStudentId(raw);
  if (!/^[A-Z0-9][A-Z0-9/-]{2,23}$/.test(normalized)) return false;
  if (normalized.endsWith('/') || normalized.endsWith('-')) return false;
  if (normalized.includes('//') || normalized.includes('--')) return false;
  const hasDigit = /\d/.test(normalized);
  const hasNonDigitChar = /[A-Z/-]/.test(normalized);
  return hasDigit && hasNonDigitChar;
}

/**
 * Requires both first name and last name (at least 2 space-separated words of letters).
 */
export function isValidStudentName(raw: string): boolean {
  const normalized = normalizeStudentName(raw);
  if (normalized.length < 5 || normalized.length > 80) return false;
  if (!/^[\p{L}\p{M} .'-]+$/u.test(normalized)) return false;
  const parts = normalized.split(' ').filter((p) => p.length > 0);
  if (parts.length < 2) return false;
  return parts.every((part) => part.replace(/[.'-]/g, '').length >= 2);
}

export function isValidEmail(raw: string): boolean {
  const normalized = normalizeEmail(raw);
  if (normalized.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized);
}

export function isValidPassword(raw: string): boolean {
  return raw.length >= 8;
}

export interface StudentSummaryStats {
  totalAttempts: number;
  bestPercent: number;
  averagePercent: number;
  passCount: number;
}

export function computeStudentStats(records: AttemptRecord[]): StudentSummaryStats {
  if (records.length === 0) {
    return {
      totalAttempts: 0,
      bestPercent: 0,
      averagePercent: 0,
      passCount: 0,
    };
  }
  let bestPercent = 0;
  let sumPercent = 0;
  let passCount = 0;

  for (const rec of records) {
    if (rec.percent > bestPercent) bestPercent = rec.percent;
    sumPercent += rec.percent;
    if (rec.passed) passCount += 1;
  }

  return {
    totalAttempts: records.length,
    bestPercent,
    averagePercent: Math.round(sumPercent / records.length),
    passCount,
  };
}

/**
 * Safely quotes a CSV cell and neutralizes spreadsheet formula injection.
 */
export function escapeCsvCell(value: string | number): string {
  const str = String(value);
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}
