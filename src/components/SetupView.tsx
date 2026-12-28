import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import type {
  AttemptRecord,
  ExamMode,
  Language,
  SavedExamSession,
  StudentRecord,
  TopicId,
} from '../types/exam';
import { CORE_TOPICS, QUESTIONS } from '../data/questions';
import { TOPIC_LABELS, UI } from '../data/translations';
import { computeStudentStats } from '../utils/authValidation';
import {
  countAnswered,
  filterQuestions,
  formatTime,
} from '../utils/examLogic';

interface SetupViewProps {
  lang: Language;
  student: StudentRecord;
  mode: ExamMode;
  topicId: TopicId;
  shuffle: boolean;
  savedSession: SavedExamSession | null;
  history: AttemptRecord[];
  onChangeMode: (mode: ExamMode) => void;
  onChangeTopic: (topicId: TopicId) => void;
  onToggleShuffle: (value: boolean) => void;
  onStartExam: () => void;
  onResumeSession: () => void;
  onDiscardSession: () => void;
  onClearHistory?: () => void;
}

export function SetupView({
  lang,
  student,
  mode,
  topicId,
  shuffle,
  savedSession,
  history,
  onChangeMode,
  onChangeTopic,
  onToggleShuffle,
  onStartExam,
  onResumeSession,
  onDiscardSession,
  onClearHistory,
}: SetupViewProps) {
  const t = UI[lang];
  const topics = TOPIC_LABELS[lang];
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const selectedQuestions = filterQuestions(QUESTIONS, topicId);
  const allTopics: TopicId[] = ['all', ...CORE_TOPICS];
  const personalStats = computeStudentStats(history);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#132a47] via-[#1c4074] to-[#2459d3] px-7 py-9 text-white md:px-10 md:py-11">
        <div className="grid items-center gap-8 md:grid-cols-[1.45fr_0.55fr]">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#bdebdc]">
              {t.eyebrow} · {student.studentId}
            </p>
            <h1 className="text-balance mt-3 text-3xl font-extrabold leading-[1.12] tracking-tight text-white md:text-[42px]">
              {t.heroTitle}
            </h1>
            <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-[#e0eaff] md:text-base">
              {t.heroBody}
            </p>
            <p className="mt-3 text-xs text-[#cde0ff]">
              {t.signedInAs}: <span className="font-semibold text-white">{student.name}</span>
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartExam}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#dff7ed] px-5 py-3 text-sm font-bold text-[#12243a] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{t.startExam}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-xs text-[#cde0ff] tabular-nums">
                {t.questionsCount(selectedQuestions.length)}
                {mode === 'timed' ? ` · 3 ${t.statMinUnit} / Q` : ''}
              </span>
            </div>
          </div>

          <div className="hidden items-center justify-center md:flex" aria-hidden="true">
            <svg
              viewBox="0 0 180 180"
              className="h-40 w-40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="90" cy="90" r="80" stroke="#8ab0ff" strokeOpacity="0.65" />
              <circle
                cx="90"
                cy="90"
                r="60"
                stroke="#b7d0ff"
                strokeOpacity="0.7"
                strokeDasharray="4 6"
              />
              <circle cx="90" cy="90" r="38" fill="#dff7ed" />
              <circle cx="170" cy="90" r="5" fill="#dff7ed" />
              <circle cx="48" cy="48" r="4" fill="#9cc0ff" />
              <text
                x="90"
                y="97"
                textAnchor="middle"
                fill="#12243a"
                fontSize="24"
                fontWeight="800"
                fontFamily="IBM Plex Mono, monospace"
              >
                {'</>'}
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* Summary metrics strip */}
      <section
        aria-label={t.examOverviewAria}
        className="grid grid-cols-1 gap-3 sm:grid-cols-3"
      >
        <div className="flex items-baseline justify-between rounded-2xl border border-[var(--line)] bg-white px-5 py-4 sm:block">
          <div className="font-mono-num text-2xl font-semibold tracking-tight text-[var(--navy)]">
            {QUESTIONS.length}
          </div>
          <div className="mt-0.5 text-xs text-[var(--muted)]">{t.statQuestions}</div>
        </div>
        <div className="flex items-baseline justify-between rounded-2xl border border-[var(--line)] bg-white px-5 py-4 sm:block">
          <div className="flex items-baseline gap-1.5 text-2xl font-semibold tracking-tight text-[var(--navy)]">
            <span className="font-mono-num">3</span>
            <span className="text-lg font-semibold">{t.statMinUnit}</span>
          </div>
          <div className="mt-0.5 text-xs text-[var(--muted)]">{t.statMinutes}</div>
        </div>
        <div className="flex items-baseline justify-between rounded-2xl border border-[var(--line)] bg-white px-5 py-4 sm:block">
          <div className="font-mono-num text-2xl font-semibold tracking-tight text-[var(--navy)]">
            {CORE_TOPICS.length}
          </div>
          <div className="mt-0.5 text-xs text-[var(--muted)]">{t.statTopics}</div>
        </div>
      </section>

      {/* Saved session prompt */}
      {savedSession && (
        <section className="flex flex-col gap-4 rounded-2xl border border-[#b9d0fb] bg-[#f1f6ff] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <RotateCcw className="mt-0.5 h-5 w-5 shrink-0 text-[var(--blue)]" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-[var(--navy)]">
                {t.savedSessionTitle}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--muted)]">
                {t.savedSessionBody(
                  countAnswered(savedSession.answers),
                  savedSession.questionIds.length,
                )}{' '}
                · {topics[savedSession.topicId]}
                {savedSession.mode === 'timed'
                  ? ` · ${formatTime(savedSession.secondsLeft)}`
                  : ''}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onDiscardSession}
              className="cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold text-[var(--muted)] transition-colors hover:bg-white/70 hover:text-[var(--ink)]"
            >
              {t.discardSaved}
            </button>
            <button
              type="button"
              onClick={onResumeSession}
              className="cursor-pointer rounded-xl bg-[var(--blue)] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[var(--blue-dark)]"
            >
              {t.resumeExam}
            </button>
          </div>
        </section>
      )}

      {/* Session Configuration */}
      <section
        id="setup"
        className="rounded-2xl border border-[var(--line)] bg-white p-6 md:p-7"
      >
        <div className="flex flex-col gap-1 border-b border-[var(--line)] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[var(--navy)]">
              {t.setupHeading}
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">{t.setupSub}</p>
          </div>
          <span className="text-xs font-medium text-[var(--muted)] tabular-nums">
            {t.questionsCount(selectedQuestions.length)}
            {mode === 'timed' ? ` · 3 ${t.statMinUnit} / Q` : ''}
          </span>
        </div>

        {/* Mode selection */}
        <div className="mt-6">
          <div className="text-xs font-semibold text-[var(--muted)]">
            {t.modeLabel}
          </div>
          <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onChangeMode('timed')}
              aria-pressed={mode === 'timed'}
              className={`cursor-pointer rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] ${
                mode === 'timed'
                  ? 'border-[var(--blue)] bg-[#f0f5ff]'
                  : 'border-[var(--line)] bg-white hover:border-[#b9c8e2]'
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--navy)]">
                <Clock className="h-4 w-4 text-[var(--blue)]" aria-hidden="true" />
                <span>{t.modeTimed}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                {t.modeTimedDesc}
              </p>
            </button>

            <button
              type="button"
              onClick={() => onChangeMode('practice')}
              aria-pressed={mode === 'practice'}
              className={`cursor-pointer rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] ${
                mode === 'practice'
                  ? 'border-[var(--blue)] bg-[#f0f5ff]'
                  : 'border-[var(--line)] bg-white hover:border-[#b9c8e2]'
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--navy)]">
                <BookOpen className="h-4 w-4 text-[var(--blue)]" aria-hidden="true" />
                <span>{t.modePractice}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                {t.modePracticeDesc}
              </p>
            </button>
          </div>
        </div>

        {/* Topic filter */}
        <div className="mt-6">
          <div className="text-xs font-semibold text-[var(--muted)]">
            {t.topicLabel}
          </div>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {allTopics.map((id) => {
              const count = filterQuestions(QUESTIONS, id).length;
              const active = topicId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeTopic(id)}
                  aria-pressed={active}
                  className={`flex cursor-pointer items-center justify-between whitespace-nowrap rounded-lg border px-3.5 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] ${
                    active
                      ? 'border-[var(--blue)] bg-[var(--blue)] text-white'
                      : 'border-[var(--line)] bg-white text-[var(--ink)] hover:border-[#9eb4de] hover:bg-[#f6f9ff]'
                  }`}
                >
                  <span className="truncate">{topics[id]}</span>
                  <span
                    className={`font-mono-num ml-2 shrink-0 ${
                      active ? 'text-[#dce6ff]' : 'text-[var(--muted)]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Shuffle toggle & Start */}
        <div className="mt-7 flex flex-col gap-4 border-t border-[var(--line)] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-[var(--ink)]">
            <input
              type="checkbox"
              checked={shuffle}
              onChange={(e) => onToggleShuffle(e.target.checked)}
              className="h-4 w-4 accent-[var(--blue)]"
            />
            <span>{t.shuffleLabel}</span>
          </label>

          <button
            type="button"
            onClick={onStartExam}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--blue)] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--blue-dark)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
          >
            <span>{t.startExam}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Personal Mini-Database Results History */}
      <section
        id="history"
        className="rounded-2xl border border-[var(--line)] bg-white p-6 md:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-[var(--navy)]">
              {t.historyTitle}
            </h2>
            <p className="mt-0.5 text-xs text-[var(--muted)] tabular-nums">
              {student.studentId} · {student.name}
            </p>
          </div>
          {history.length > 0 && onClearHistory && (
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors hover:bg-[#f2f5fa] hover:text-[var(--bad)]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.historyClear}</span>
            </button>
          )}
        </div>

        {history.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl bg-[#f5f7fb] p-3.5 text-center sm:text-left">
            <div>
              <div className="font-mono-num text-lg font-semibold text-[var(--navy)]">
                {personalStats.totalAttempts}
              </div>
              <div className="text-[11px] text-[var(--muted)]">
                {t.myAttemptsStat}
              </div>
            </div>
            <div>
              <div className="font-mono-num text-lg font-semibold text-[var(--good)]">
                {personalStats.bestPercent}%
              </div>
              <div className="text-[11px] text-[var(--muted)]">
                {t.bestScoreStat}
              </div>
            </div>
            <div>
              <div className="font-mono-num text-lg font-semibold text-[var(--navy)]">
                {personalStats.averagePercent}%
              </div>
              <div className="text-[11px] text-[var(--muted)]">
                {t.averageScoreStat}
              </div>
            </div>
          </div>
        )}

        {history.length === 0 ? (
          <p className="py-6 text-sm text-[var(--muted)]">{t.historyEmpty}</p>
        ) : (
          <div className="mt-3 divide-y divide-[var(--line)]">
            {history.map((record) => {
              const isExpanded = expandedId === record.id;
              const dateLabel = new Date(record.completedAt).toLocaleDateString(
                lang === 'am' ? 'am-ET' : 'en-US',
                { month: 'short', day: 'numeric', year: 'numeric' },
              );
              const hasBreakdown =
                Array.isArray(record.breakdown) && record.breakdown.length > 0;

              return (
                <div key={record.id} className="py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <div className="font-semibold text-[var(--ink)]">
                        {topics[record.topicId]}
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--muted)]">
                        {dateLabel} ·{' '}
                        {record.mode === 'timed' ? t.modeTimed : t.modePractice} ·{' '}
                        <span className="font-mono-num">
                          {formatTime(record.timeUsedSeconds)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <span className="text-xs text-[var(--muted)] tabular-nums">
                          {record.correct}/{record.total}
                        </span>{' '}
                        <span
                          className={`font-mono-num text-sm font-semibold ${
                            record.passed ? 'text-[var(--good)]' : 'text-[var(--bad)]'
                          }`}
                        >
                          {record.percent}%
                        </span>
                      </div>

                      {hasBreakdown && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : record.id)
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--line)] bg-white px-2.5 py-1 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[#f5f7fb]"
                        >
                          <span>
                            {isExpanded
                              ? t.historyHideBreakdown
                              : t.historyToggleBreakdown}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {isExpanded && hasBreakdown && (
                    <div className="mt-3 grid gap-2 rounded-xl bg-[#f5f7fb] p-3.5 sm:grid-cols-2">
                      {record.breakdown.map((b) => (
                        <div
                          key={b.topicId}
                          className="flex items-center justify-between text-xs"
                        >
                          <span className="text-[var(--ink)]">
                            {topics[b.topicId]}
                          </span>
                          <span
                            className={`font-mono-num font-semibold ${
                              b.percent >= 70
                                ? 'text-[var(--good)]'
                                : 'text-[var(--bad)]'
                            }`}
                          >
                            {b.correct}/{b.total} ({b.percent}%)
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
