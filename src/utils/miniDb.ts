import type { SavedExamSession } from '../types/exam';

const DRAFTS_KEY = 'csExitPrep.miniDb.drafts.v1';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota or storage restriction failures gracefully
  }
}

export function loadStudentDraft(studentUid: string): SavedExamSession | null {
  const drafts = readJson<Record<string, SavedExamSession>>(DRAFTS_KEY, {});
  const draft = drafts[studentUid];
  if (
    !draft ||
    !Array.isArray(draft.questionIds) ||
    draft.questionIds.length === 0 ||
    !Array.isArray(draft.answers) ||
    draft.answers.length !== draft.questionIds.length
  ) {
    return null;
  }
  return draft;
}

export function saveStudentDraft(studentUid: string, draft: SavedExamSession): void {
  const drafts = readJson<Record<string, SavedExamSession>>(DRAFTS_KEY, {});
  drafts[studentUid] = draft;
  writeJson(DRAFTS_KEY, drafts);
}

export function clearStudentDraft(studentUid: string): void {
  const drafts = readJson<Record<string, SavedExamSession>>(DRAFTS_KEY, {});
  if (studentUid in drafts) {
    delete drafts[studentUid];
    writeJson(DRAFTS_KEY, drafts);
  }
}
