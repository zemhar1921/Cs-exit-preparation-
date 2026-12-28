export type Language = 'en' | 'am';

export type ExamMode = 'timed' | 'practice';

export type ActivityMode = 'none' | ExamMode;

export type TopicId =
  | 'all'
  | 'dbms'
  | 'networking'
  | 'os'
  | 'algorithms'
  | 'programming'
  | 'se'
  | 'ds'
  | 'security'
  | 'automata'
  | 'ai'
  | 'architecture';

export type CoreTopicId = Exclude<TopicId, 'all'>;

export type ActivityTopicId = 'none' | TopicId;

export type Screen = 'auth' | 'setup' | 'exam' | 'results' | 'admin';

export type ReviewFilter = 'all' | 'incorrect' | 'correct' | 'unanswered';

export interface Question {
  id: string;
  topicId: CoreTopicId;
  q: string;
  am: string;
  options: [string, string, string, string];
  optsAm: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explanation: string;
  explanationAm: string;
}

export interface TopicBreakdown {
  topicId: CoreTopicId;
  correct: number;
  total: number;
  percent: number;
}

export interface ExamResult {
  correct: number;
  incorrect: number;
  unanswered: number;
  total: number;
  percent: number;
  passed: boolean;
  timeUsedSeconds: number;
  timeUp: boolean;
  mode: ExamMode;
  topicId: TopicId;
  breakdown: TopicBreakdown[];
}

export interface AttemptRecord {
  id: string;
  uid?: string;
  studentKey: string;
  schoolCode: string;
  studentId: string;
  studentName: string;
  completedAt: string;
  mode: ExamMode;
  topicId: TopicId;
  correct: number;
  total: number;
  percent: number;
  passed: boolean;
  timeUsedSeconds: number;
  breakdown: TopicBreakdown[];
}

export interface SchoolRecord {
  code: string;
  label: string;
  createdAt: string;
}

export interface StudentRecord {
  uid: string;
  recordKey: string;
  indexId: string;
  schoolCode: string;
  studentId: string;
  name: string;
  email: string;
  role: 'student';
  totalAttempts: number;
  studySessionsCount: number;
  bestPercent: number;
  lastActivityMode: ActivityMode;
  lastActivityTopic: ActivityTopicId;
  lastActivityAt: string;
  createdAt: string;
  updatedAt: string;
  // Optional legacy fields retained only for miniDb.ts compatibility
  salt?: string;
  passwordHash?: string;
}

export interface AdminPassphraseRecord {
  salt: string;
  hash: string;
  createdAt: string;
}

export interface SavedExamSession {
  mode: ExamMode;
  topicId: TopicId;
  questionIds: string[];
  currentIndex: number;
  answers: Array<number | null>;
  flaggedIds: string[];
  secondsLeft: number;
  totalSeconds: number;
}
