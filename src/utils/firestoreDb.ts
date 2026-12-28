import type { User } from 'firebase/auth';
import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import type {
  ActivityMode,
  ActivityTopicId,
  AttemptRecord,
  ExamMode,
  StudentRecord,
  TopicBreakdown,
  TopicId,
} from '../types/exam';
import {
  buildStudentKey,
  encodeStudentIndexId,
  isValidSchoolCode,
  isValidStudentId,
  isValidStudentName,
  normalizeSchoolCode,
  normalizeStudentId,
  normalizeStudentName,
} from './authValidation';
import { OperationType, db, handleFirestoreError } from './firebase';

function timestampToIso(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === 'string') {
    return value;
  }
  return new Date().toISOString();
}

function mapStudentDoc(data: Record<string, unknown>, fallbackUid: string): StudentRecord {
  return {
    uid: String(data.uid ?? fallbackUid),
    recordKey: String(data.studentKey ?? ''),
    indexId: String(data.indexId ?? ''),
    schoolCode: String(data.schoolCode ?? ''),
    studentId: String(data.studentId ?? ''),
    name: String(data.name ?? ''),
    email: String(data.email ?? ''),
    role: 'student',
    totalAttempts: typeof data.totalAttempts === 'number' ? data.totalAttempts : 0,
    studySessionsCount:
      typeof data.studySessionsCount === 'number' ? data.studySessionsCount : 0,
    bestPercent: typeof data.bestPercent === 'number' ? data.bestPercent : 0,
    lastActivityMode: (data.lastActivityMode as ActivityMode) ?? 'none',
    lastActivityTopic: (data.lastActivityTopic as ActivityTopicId) ?? 'none',
    lastActivityAt: timestampToIso(data.lastActivityAt),
    createdAt: timestampToIso(data.createdAt),
    updatedAt: timestampToIso(data.updatedAt),
  };
}

function mapAttemptDoc(data: Record<string, unknown>, docId: string): AttemptRecord {
  const rawBreakdown = Array.isArray(data.breakdown) ? data.breakdown : [];
  const breakdown: TopicBreakdown[] = rawBreakdown
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
    .slice(0, 10)
    .map((item) => ({
      topicId: item.topicId as TopicBreakdown['topicId'],
      correct: typeof item.correct === 'number' ? item.correct : 0,
      total: typeof item.total === 'number' ? item.total : 0,
      percent: typeof item.percent === 'number' ? item.percent : 0,
    }));

  return {
    id: String(data.id ?? docId),
    uid: typeof data.uid === 'string' ? data.uid : undefined,
    studentKey: String(data.studentKey ?? ''),
    schoolCode: String(data.schoolCode ?? ''),
    studentId: String(data.studentId ?? ''),
    studentName: String(data.studentName ?? ''),
    completedAt: timestampToIso(data.completedAt),
    mode: (data.mode as ExamMode) ?? 'timed',
    topicId: (data.topicId as TopicId) ?? 'all',
    correct: typeof data.correct === 'number' ? data.correct : 0,
    total: typeof data.total === 'number' ? data.total : 1,
    percent: typeof data.percent === 'number' ? data.percent : 0,
    passed: Boolean(data.passed),
    timeUsedSeconds: typeof data.timeUsedSeconds === 'number' ? data.timeUsedSeconds : 0,
    breakdown,
  };
}

export async function fetchStudentProfile(uid: string): Promise<StudentRecord | null> {
  const path = `students/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'students', uid));
    if (!snap.exists()) return null;
    return mapStudentDoc(snap.data() as Record<string, unknown>, snap.id);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export type RegisterCloudStudentOutcome =
  | { ok: true; student: StudentRecord }
  | { ok: false; errorKey: 'school' | 'name' | 'studentId' | 'duplicateId' | 'unverified' | 'unknown' };

export async function registerCloudStudent(params: {
  user: User;
  schoolCode: string;
  studentId: string;
  name: string;
}): Promise<RegisterCloudStudentOutcome> {
  if (!params.user.emailVerified || !params.user.email) {
    return { ok: false, errorKey: 'unverified' };
  }
  if (!isValidSchoolCode(params.schoolCode)) {
    return { ok: false, errorKey: 'school' };
  }
  const cleanName = normalizeStudentName(params.name);
  if (!isValidStudentName(cleanName)) {
    return { ok: false, errorKey: 'name' };
  }
  const cleanStudentId = normalizeStudentId(params.studentId);
  if (!isValidStudentId(cleanStudentId)) {
    return { ok: false, errorKey: 'studentId' };
  }

  const cleanSchoolCode = normalizeSchoolCode(params.schoolCode);
  const studentKey = buildStudentKey(cleanSchoolCode, cleanStudentId);
  const indexId = encodeStudentIndexId(cleanSchoolCode, cleanStudentId);
  const uid = params.user.uid;
  const email = params.user.email;

  try {
    const batch = writeBatch(db);
    const studentRef = doc(db, 'students', uid);
    const indexRef = doc(db, 'studentIndex', indexId);

    batch.set(indexRef, {
      uid,
      schoolCode: cleanSchoolCode,
      studentId: cleanStudentId,
      createdAt: serverTimestamp(),
    });

    batch.set(studentRef, {
      uid,
      studentId: cleanStudentId,
      studentKey,
      indexId,
      schoolCode: cleanSchoolCode,
      name: cleanName,
      email,
      role: 'student',
      totalAttempts: 0,
      studySessionsCount: 0,
      bestPercent: 0,
      lastActivityMode: 'none',
      lastActivityTopic: 'none',
      lastActivityAt: serverTimestamp(),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    await batch.commit();

    const nowIso = new Date().toISOString();
    return {
      ok: true,
      student: {
        uid,
        recordKey: studentKey,
        indexId,
        schoolCode: cleanSchoolCode,
        studentId: cleanStudentId,
        name: cleanName,
        email,
        role: 'student',
        totalAttempts: 0,
        studySessionsCount: 0,
        bestPercent: 0,
        lastActivityMode: 'none',
        lastActivityTopic: 'none',
        lastActivityAt: nowIso,
        createdAt: nowIso,
        updatedAt: nowIso,
      },
    };
  } catch (error) {
    const msg = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
    if (msg.includes('already') || msg.includes('exists') || msg.includes('permission')) {
      return { ok: false, errorKey: 'duplicateId' };
    }
    console.error('Student registration failed:', error);
    return { ok: false, errorKey: 'unknown' };
  }
}

export async function recordActivityStart(
  uid: string,
  mode: ExamMode,
  topicId: TopicId,
): Promise<void> {
  const path = `students/${uid}`;
  try {
    await updateDoc(doc(db, 'students', uid), {
      lastActivityMode: mode,
      lastActivityTopic: topicId,
      lastActivityAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    // Non-blocking activity marker; log structured context without disrupting exam start
    console.error(
      'Activity start log failed:',
      JSON.stringify({ path, error: error instanceof Error ? error.message : String(error) }),
    );
  }
}

export async function saveExamAttempt(
  student: StudentRecord,
  attempt: Omit<AttemptRecord, 'completedAt'>,
): Promise<StudentRecord> {
  const path = `attempts/${attempt.id}`;
  const isStudy = attempt.mode === 'practice';
  const nextTotalAttempts = student.totalAttempts + 1;
  const nextStudyCount = student.studySessionsCount + (isStudy ? 1 : 0);
  const nextBestPercent = Math.max(student.bestPercent, attempt.percent);

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'attempts', attempt.id), {
      id: attempt.id,
      uid: student.uid,
      studentKey: student.recordKey,
      schoolCode: student.schoolCode,
      studentId: student.studentId,
      studentName: student.name,
      mode: attempt.mode,
      topicId: attempt.topicId,
      correct: Math.min(Math.max(0, Math.round(attempt.correct)), Math.max(1, Math.round(attempt.total))),
      total: Math.min(Math.max(1, Math.round(attempt.total)), 200),
      percent: Math.min(Math.max(0, Math.round(attempt.percent)), 100),
      passed: Boolean(attempt.passed),
      timeUsedSeconds: Math.min(Math.max(0, Math.round(attempt.timeUsedSeconds)), 86400),
      breakdown: attempt.breakdown.slice(0, 10).map((b) => ({
        topicId: b.topicId,
        correct: b.correct,
        total: b.total,
        percent: b.percent,
      })),
      completedAt: serverTimestamp(),
    });

    batch.update(doc(db, 'students', student.uid), {
      totalAttempts: nextTotalAttempts,
      studySessionsCount: nextStudyCount,
      bestPercent: nextBestPercent,
      lastActivityMode: attempt.mode,
      lastActivityTopic: attempt.topicId,
      lastActivityAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    await batch.commit();

    const nowIso = new Date().toISOString();
    return {
      ...student,
      totalAttempts: nextTotalAttempts,
      studySessionsCount: nextStudyCount,
      bestPercent: nextBestPercent,
      lastActivityMode: attempt.mode,
      lastActivityTopic: attempt.topicId,
      lastActivityAt: nowIso,
      updatedAt: nowIso,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchStudentAttempts(uid: string): Promise<AttemptRecord[]> {
  const path = 'attempts';
  try {
    const q = query(
      collection(db, 'attempts'),
      where('uid', '==', uid),
      limit(100),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapAttemptDoc(d.data() as Record<string, unknown>, d.id))
      .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllStudentsForOwner(): Promise<StudentRecord[]> {
  const path = 'students';
  try {
    const q = query(collection(db, 'students'), orderBy('createdAt', 'desc'), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => mapStudentDoc(d.data() as Record<string, unknown>, d.id));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllAttemptsForOwner(): Promise<AttemptRecord[]> {
  const path = 'attempts';
  try {
    const q = query(collection(db, 'attempts'), orderBy('completedAt', 'desc'), limit(300));
    const snap = await getDocs(q);
    return snap.docs.map((d) => mapAttemptDoc(d.data() as Record<string, unknown>, d.id));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteAttemptAsOwner(attemptId: string): Promise<void> {
  const path = `attempts/${attemptId}`;
  try {
    await deleteDoc(doc(db, 'attempts', attemptId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function buildOwnerBackupJson(
  students: StudentRecord[],
  attempts: AttemptRecord[],
): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      source: 'firestore',
      students: students.map((s) => ({
        studentId: s.studentId,
        name: s.name,
        email: s.email,
        totalAttempts: s.totalAttempts,
        studySessionsCount: s.studySessionsCount,
        bestPercent: s.bestPercent,
        lastActivityMode: s.lastActivityMode,
        lastActivityTopic: s.lastActivityTopic,
        lastActivityAt: s.lastActivityAt,
        createdAt: s.createdAt,
      })),
      results: attempts.map((r) => ({
        id: r.id,
        studentId: r.studentId,
        studentName: r.studentName,
        mode: r.mode,
        topicId: r.topicId,
        correct: r.correct,
        total: r.total,
        percent: r.percent,
        passed: r.passed,
        timeUsedSeconds: r.timeUsedSeconds,
        completedAt: r.completedAt,
      })),
    },
    null,
    2,
  );
}
