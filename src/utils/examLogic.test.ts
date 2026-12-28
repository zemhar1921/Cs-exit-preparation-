import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../data/questions';
import {
  calculateExamResult,
  computeExamDurationSeconds,
  countAnswered,
  filterQuestions,
  filterReviewIndices,
  formatTime,
  getProgressPercent,
  shuffleQuestions,
  toggleFlagId,
} from './examLogic';

test('filterQuestions returns all items for "all" and scoped items for a topic', () => {
  assert.equal(filterQuestions(QUESTIONS, 'all').length, 91);
  const dbms = filterQuestions(QUESTIONS, 'dbms');
  assert.equal(dbms.length, 11);
  assert.ok(dbms.every((q) => q.topicId === 'dbms'));
});

test('formatTime formats minutes and seconds with zero padding and clamps negatives', () => {
  assert.equal(formatTime(600), '10:00');
  assert.equal(formatTime(16740), '279:00');
  assert.equal(formatTime(65), '01:05');
  assert.equal(formatTime(0), '00:00');
  assert.equal(formatTime(-12), '00:00');
});

test('computeExamDurationSeconds scales at 3 minutes (180s) per question', () => {
  assert.equal(computeExamDurationSeconds(93), 16740);
  assert.equal(computeExamDurationSeconds(91), 16380);
  assert.equal(computeExamDurationSeconds(16), 2880);
  assert.equal(computeExamDurationSeconds(2), 360);
  assert.equal(computeExamDurationSeconds(0), 60);
});

test('calculateExamResult computes exact score, pass status, and per-topic breakdown', () => {
  const subset = [
    ...QUESTIONS.filter((q) => q.topicId === 'dbms').slice(0, 2),
    ...QUESTIONS.filter((q) => q.topicId === 'networking').slice(0, 2),
  ];
  const answers: Array<number | null> = [
    subset[0].answer, // dbms correct
    (subset[1].answer + 1) % 4, // dbms incorrect
    subset[2].answer, // networking correct
    null, // networking unanswered
  ];
  const result = calculateExamResult({
    questions: subset,
    answers,
    mode: 'timed',
    topicId: 'all',
    timeUsedSeconds: 185,
    timeUp: false,
  });

  assert.equal(result.correct, 2);
  assert.equal(result.incorrect, 1);
  assert.equal(result.unanswered, 1);
  assert.equal(result.total, 4);
  assert.equal(result.percent, 50);
  assert.equal(result.passed, false);
  assert.equal(result.breakdown.length, 2);
  assert.deepEqual(result.breakdown[0], {
    topicId: 'dbms',
    correct: 1,
    total: 2,
    percent: 50,
  });
});

test('calculateExamResult marks passed at 70% or higher', () => {
  const subset = QUESTIONS.slice(0, 10);
  const answers = subset.map((q, idx) => (idx < 7 ? q.answer : (q.answer + 1) % 4));
  const result = calculateExamResult({
    questions: subset,
    answers,
    mode: 'practice',
    topicId: 'all',
    timeUsedSeconds: 90,
    timeUp: false,
  });
  assert.equal(result.percent, 70);
  assert.equal(result.passed, true);
});

test('filterReviewIndices accurately splits correct, incorrect, and unanswered', () => {
  const subset = QUESTIONS.slice(0, 3);
  const answers: Array<number | null> = [
    subset[0].answer,
    (subset[1].answer + 1) % 4,
    null,
  ];
  assert.deepEqual(filterReviewIndices(subset, answers, 'all'), [0, 1, 2]);
  assert.deepEqual(filterReviewIndices(subset, answers, 'correct'), [0]);
  assert.deepEqual(filterReviewIndices(subset, answers, 'incorrect'), [1]);
  assert.deepEqual(filterReviewIndices(subset, answers, 'unanswered'), [2]);
});

test('toggleFlagId adds and removes question ids without mutating input', () => {
  const initial = ['dbms-1'];
  const added = toggleFlagId(initial, 'os-1');
  assert.deepEqual(initial, ['dbms-1']);
  assert.deepEqual(added, ['dbms-1', 'os-1']);
  assert.deepEqual(toggleFlagId(added, 'dbms-1'), ['os-1']);
});

test('countAnswered and getProgressPercent handle edge cases', () => {
  assert.equal(countAnswered([null, 1, null, 3]), 2);
  assert.equal(getProgressPercent(0, 16), 6);
  assert.equal(getProgressPercent(15, 16), 100);
  assert.equal(getProgressPercent(0, 0), 0);
});

test('shuffleQuestions preserves all elements deterministically with seeded rng', () => {
  const subset = QUESTIONS.slice(0, 4);
  const shuffled = shuffleQuestions(subset, () => 0.1);
  assert.equal(shuffled.length, 4);
  assert.deepEqual(
    shuffled.map((q) => q.id).sort(),
    subset.map((q) => q.id).sort(),
  );
});
