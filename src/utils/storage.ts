import type { AttemptRecord, Language, SavedExamSession } from '../types/exam';

const KEYS = {
  language: 'cs_exit_prep_lang_v1',
  history: 'cs_exit_prep_history_v1',
  session: 'cs_exit_prep_session_v1',
} as const;

export function loadLanguage(): Language {
  try {
    const val = localStorage.getItem(KEYS.language);
    return val === 'am' ? 'am' : 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(KEYS.language, lang);
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function loadHistory(): AttemptRecord[] {
  try {
    const raw = localStorage.getItem(KEYS.history);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 10) : [];
  } catch {
    return [];
  }
}

export function saveHistory(records: AttemptRecord[]): void {
  try {
    localStorage.setItem(KEYS.history, JSON.stringify(records.slice(0, 10)));
  } catch {
    // Ignore storage errors
  }
}

export function loadSavedSession(): SavedExamSession | null {
  try {
    const raw = localStorage.getItem(KEYS.session);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedExamSession>;
    if (
      !parsed ||
      !Array.isArray(parsed.questionIds) ||
      parsed.questionIds.length === 0 ||
      !Array.isArray(parsed.answers) ||
      parsed.answers.length !== parsed.questionIds.length ||
      typeof parsed.currentIndex !== 'number' ||
      typeof parsed.secondsLeft !== 'number' ||
      typeof parsed.totalSeconds !== 'number'
    ) {
      return null;
    }
    return {
      mode: parsed.mode === 'practice' ? 'practice' : 'timed',
      topicId: parsed.topicId ?? 'all',
      questionIds: parsed.questionIds,
      currentIndex: Math.min(
        Math.max(0, parsed.currentIndex),
        parsed.questionIds.length - 1,
      ),
      answers: parsed.answers,
      flaggedIds: Array.isArray(parsed.flaggedIds) ? parsed.flaggedIds : [],
      secondsLeft: Math.max(0, parsed.secondsLeft),
      totalSeconds: Math.max(1, parsed.totalSeconds),
    };
  } catch {
    return null;
  }
}

export function saveSession(session: SavedExamSession): void {
  try {
    localStorage.setItem(KEYS.session, JSON.stringify(session));
  } catch {
    // Ignore storage errors
  }
}

export function clearSavedSession(): void {
  try {
    localStorage.removeItem(KEYS.session);
  } catch {
    // Ignore storage errors
  }
}
