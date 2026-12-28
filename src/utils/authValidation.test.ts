import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildStudentKey,
  computeStudentStats,
  encodeStudentIndexId,
  escapeCsvCell,
  isOwnerEmail,
  isValidEmail,
  isValidPassword,
  isValidSchoolCode,
  isValidStudentId,
  isValidStudentName,
  normalizeStudentId,
  OWNER_EMAIL,
  REQUIRED_SCHOOL_CODE,
} from './authValidation';
import type { AttemptRecord } from '../types/exam';

test('isValidSchoolCode accepts only ADUMK (case-insensitive with trim)', () => {
  assert.equal(REQUIRED_SCHOOL_CODE, 'ADUMK');
  assert.equal(isValidSchoolCode('ADUMK'), true);
  assert.equal(isValidSchoolCode('  adumk '), true);
  assert.equal(isValidSchoolCode('ADU'), false);
  assert.equal(isValidSchoolCode('OTHER'), false);
  assert.equal(isValidSchoolCode(''), false);
});

test('isValidStudentId requires both digits and non-digit characters (rejects pure int and letters-only)', () => {
  assert.equal(isValidStudentId('0083/23'), true);
  assert.equal(isValidStudentId('cs/0083/23'), true);
  assert.equal(isValidStudentId('UGR-1024-25'), true);
  assert.equal(isValidStudentId('CS101'), true);
  assert.equal(normalizeStudentId('  cs/0083/23 '), 'CS/0083/23');

  assert.equal(isValidStudentId('12'), false); // too short
  assert.equal(isValidStudentId('123456'), false); // numbers only (int)
  assert.equal(isValidStudentId('008323'), false); // numbers only (int)
  assert.equal(isValidStudentId('ABC'), false); // letters only
  assert.equal(isValidStudentId('ABCDEF'), false); // letters/spelling only
  assert.equal(isValidStudentId('0083/'), false); // trailing slash
  assert.equal(isValidStudentId('0083//23'), false); // double slash
  assert.equal(isValidStudentId('0083 23!'), false); // invalid symbol
});

test('buildStudentKey produces normalized composite primary key with ADUMK', () => {
  assert.equal(buildStudentKey('adumk', '0083/23'), 'ADUMK::0083/23');
  assert.equal(buildStudentKey('ADUMK', ' cs/0091/24 '), 'ADUMK::CS/0091/24');
});

test('isValidStudentName requires both first and last name in Latin or Amharic', () => {
  assert.equal(isValidStudentName('Abebe Kebede'), true);
  assert.equal(isValidStudentName('አበበ ከበደ'), true);
  assert.equal(isValidStudentName('Abebe Kebede Tadesse'), true);
  assert.equal(isValidStudentName('Abebe'), false); // single name rejected
  assert.equal(isValidStudentName('አበበ'), false); // single name rejected
  assert.equal(isValidStudentName('M. Tadesse'), false); // initial only
  assert.equal(isValidStudentName('A'), false);
  assert.equal(isValidStudentName('User123 Name'), false);
});

test('isValidEmail and isValidPassword enforce basic rules', () => {
  assert.equal(isValidEmail('student@example.com'), true);
  assert.equal(isValidEmail('bad-email'), false);
  assert.equal(isValidPassword('12345678'), true);
  assert.equal(isValidPassword('short'), false);
});

test('computeStudentStats calculates total, best, average, and pass count', () => {
  const empty = computeStudentStats([]);
  assert.deepEqual(empty, {
    totalAttempts: 0,
    bestPercent: 0,
    averagePercent: 0,
    passCount: 0,
  });

  const sample: AttemptRecord[] = [
    {
      id: '1',
      studentKey: 'ADUMK::0083/23',
      schoolCode: 'ADUMK',
      studentId: '0083/23',
      studentName: 'Test Student',
      completedAt: '2026-12-28T10:00:00.000Z',
      mode: 'timed',
      topicId: 'all',
      correct: 8,
      total: 16,
      percent: 50,
      passed: false,
      timeUsedSeconds: 300,
      breakdown: [],
    },
    {
      id: '2',
      studentKey: 'ADUMK::0083/23',
      schoolCode: 'ADUMK',
      studentId: '0083/23',
      studentName: 'Test Student',
      completedAt: '2026-12-28T11:00:00.000Z',
      mode: 'practice',
      topicId: 'dbms',
      correct: 2,
      total: 2,
      percent: 100,
      passed: true,
      timeUsedSeconds: 90,
      breakdown: [],
    },
  ];
  assert.deepEqual(computeStudentStats(sample), {
    totalAttempts: 2,
    bestPercent: 100,
    averagePercent: 75,
    passCount: 1,
  });
});

test('escapeCsvCell protects against CSV formula injection and quotes commas', () => {
  assert.equal(escapeCsvCell('0083/23'), '"0083/23"');
  assert.equal(escapeCsvCell('=CMD()'), `"'=CMD()"`);
  assert.equal(escapeCsvCell('Hello, "world"'), '"Hello, ""world"""');
});

test('encodeStudentIndexId produces injective Firestore-safe IDs without collisions', () => {
  const slashId = encodeStudentIndexId('adumk', '0083/23');
  const dashId = encodeStudentIndexId('adumk', '0083-23');
  assert.match(slashId, /^[a-zA-Z0-9_-]+$/);
  assert.match(dashId, /^[a-zA-Z0-9_-]+$/);
  assert.notEqual(slashId, dashId);
});

test('isOwnerEmail requires exact verified owner email', () => {
  assert.equal(isOwnerEmail(OWNER_EMAIL, true), true);
  assert.equal(isOwnerEmail('  MALEDA597@gmail.com ', true), true);
  assert.equal(isOwnerEmail(OWNER_EMAIL, false), false);
  assert.equal(isOwnerEmail('student@gmail.com', true), false);
  assert.equal(isOwnerEmail(null, true), false);
});

