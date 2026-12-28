import type {
  CoreTopicId,
  ExamMode,
  ExamResult,
  Question,
  ReviewFilter,
  TopicBreakdown,
  TopicId,
} from '../types/exam';

export const PASS_THRESHOLD_PERCENT = 70;
export const SECONDS_PER_QUESTION = 180;

export function filterQuestions(allQuestions: Question[], topicId: TopicId): Question[] {
  if (topicId === 'all') {
    return [...allQuestions];
  }
  return allQuestions.filter((q) => q.topicId === topicId);
}

export function shuffleQuestions(items: Question[], rng: () => number = Math.random): Question[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function computeExamDurationSeconds(questionCount: number): number {
  if (questionCount <= 0) return 60;
  return questionCount * SECONDS_PER_QUESTION;
}

export function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function countAnswered(answers: Array<number | null>): number {
  return answers.reduce<number>((sum, val) => sum + (val !== null ? 1 : 0), 0);
}

export function getProgressPercent(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round(((currentIndex + 1) / total) * 100)));
}

export function toggleFlagId(flaggedIds: string[], questionId: string): string[] {
  if (flaggedIds.includes(questionId)) {
    return flaggedIds.filter((id) => id !== questionId);
  }
  return [...flaggedIds, questionId];
}

export function calculateExamResult(params: {
  questions: Question[];
  answers: Array<number | null>;
  mode: ExamMode;
  topicId: TopicId;
  timeUsedSeconds: number;
  timeUp: boolean;
}): ExamResult {
  const { questions, answers, mode, topicId, timeUsedSeconds, timeUp } = params;
  const total = questions.length;
  let correct = 0;
  let incorrect = 0;
  let unanswered = 0;

  const topicMap = new Map<CoreTopicId, { correct: number; total: number }>();

  questions.forEach((question, index) => {
    const selected = answers[index] ?? null;
    const stats = topicMap.get(question.topicId) ?? { correct: 0, total: 0 };
    stats.total += 1;

    if (selected === null) {
      unanswered += 1;
    } else if (selected === question.answer) {
      correct += 1;
      stats.correct += 1;
    } else {
      incorrect += 1;
    }

    topicMap.set(question.topicId, stats);
  });

  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  const breakdown: TopicBreakdown[] = Array.from(topicMap.entries()).map(
    ([id, stats]) => ({
      topicId: id,
      correct: stats.correct,
      total: stats.total,
      percent: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
    }),
  );

  return {
    correct,
    incorrect,
    unanswered,
    total,
    percent,
    passed: percent >= PASS_THRESHOLD_PERCENT,
    timeUsedSeconds: Math.max(0, Math.floor(timeUsedSeconds)),
    timeUp,
    mode,
    topicId,
    breakdown,
  };
}

export function filterReviewIndices(
  questions: Question[],
  answers: Array<number | null>,
  filter: ReviewFilter,
): number[] {
  return questions.reduce<number[]>((indices, question, index) => {
    const selected = answers[index] ?? null;
    if (filter === 'all') {
      indices.push(index);
    } else if (filter === 'correct' && selected === question.answer) {
      indices.push(index);
    } else if (filter === 'incorrect' && selected !== null && selected !== question.answer) {
      indices.push(index);
    } else if (filter === 'unanswered' && selected === null) {
      indices.push(index);
    }
    return indices;
  }, []);
}
