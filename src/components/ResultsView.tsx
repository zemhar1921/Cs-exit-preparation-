import { useState } from 'react';
import {
  CheckCircle2,
  MinusCircle,
  RotateCcw,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';
import type {
  ExamResult,
  Language,
  Question,
  ReviewFilter,
} from '../types/exam';
import { TOPIC_LABELS, UI } from '../data/translations';
import { filterReviewIndices, formatTime } from '../utils/examLogic';

interface ResultsViewProps {
  lang: Language;
  result: ExamResult;
  questions: Question[];
  answers: Array<number | null>;
  onRetry: () => void;
  onChangeSettings: () => void;
}

export function ResultsView({
  lang,
  result,
  questions,
  answers,
  onRetry,
  onChangeSettings,
}: ResultsViewProps) {
  const t = UI[lang];
  const topics = TOPIC_LABELS[lang];
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const filteredIndices = filterReviewIndices(questions, answers, filter);
  const ringRadius = 52;
  const circumference = 2 * Math.PI * ringRadius;
  const dashOffset = circumference * (1 - result.percent / 100);

  const filterOptions: Array<{ id: ReviewFilter; label: string; count: number }> = [
    { id: 'all', label: t.filterAll, count: result.total },
    { id: 'incorrect', label: t.filterIncorrect, count: result.incorrect },
    { id: 'correct', label: t.filterCorrect, count: result.correct },
    { id: 'unanswered', label: t.filterUnanswered, count: result.unanswered },
  ];

  return (
    <div className="space-y-6">
      {/* Score Summary Card */}
      <section className="rounded-2xl border border-[var(--line)] bg-white px-6 py-8 text-center md:px-10">
        <div className="relative mx-auto h-36 w-36">
          <svg viewBox="0 0 124 124" className="h-full w-full -rotate-90">
            <circle
              cx="62"
              cy="62"
              r={ringRadius}
              stroke="#e9eef5"
              strokeWidth="10"
              fill="none"
            />
            <circle
              cx="62"
              cy="62"
              r={ringRadius}
              stroke={result.passed ? 'var(--good)' : 'var(--bad)'}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              fill="none"
              className="transition-all duration-500"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <strong className="font-mono-num text-3xl font-semibold text-[var(--navy)]">
              {result.percent}%
            </strong>
            <span className="mt-0.5 text-[11px] font-medium text-[var(--muted)]">
              {t.scoreLabel}
            </span>
          </div>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[var(--navy)] md:text-3xl">
          {result.timeUp ? t.timeUpTitle : t.completeTitle}
        </h1>
        <p
          className={`mt-2 inline-flex items-center gap-1.5 text-sm font-semibold ${
            result.passed ? 'text-[var(--good)]' : 'text-[var(--bad)]'
          }`}
        >
          {result.passed ? (
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <XCircle className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{result.passed ? t.passedLabel : t.needsReviewLabel}</span>
        </p>

        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
          {result.timeUp
            ? t.timeUpMsg
            : result.passed
              ? t.resultGood
              : t.resultTry}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[var(--ink)] tabular-nums">
          <span className="font-semibold">
            {t.scoreFraction(result.correct, result.total)}
          </span>
          <span className="text-[#cbd5e1]" aria-hidden="true">
            ·
          </span>
          <span className="text-[var(--muted)]">
            {t.timeUsed}{' '}
            <span className="font-mono-num font-semibold text-[var(--navy)]">
              {formatTime(result.timeUsedSeconds)}
            </span>
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--blue)] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[var(--blue-dark)]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t.tryAgain}</span>
          </button>
          <button
            type="button"
            onClick={onChangeSettings}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#eef2f7] px-5 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[#e1e7f0]"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>{t.newSetup}</span>
          </button>
        </div>
      </section>

      {/* Topic Breakdown */}
      <section className="rounded-2xl border border-[var(--line)] bg-white p-6 md:p-7">
        <h2 className="text-lg font-bold tracking-tight text-[var(--navy)]">
          {t.breakdownTitle}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {result.breakdown.map((item) => (
            <div key={item.topicId} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="font-medium text-[var(--ink)]">
                  {topics[item.topicId]}
                </span>
                <span className="font-mono-num text-xs font-semibold text-[var(--muted)]">
                  {item.correct}/{item.total} ({item.percent}%)
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#edf1f7]">
                <div
                  className={`h-full origin-left transition-transform duration-300 ${
                    item.percent >= 70 ? 'bg-[var(--good)]' : 'bg-[var(--bad)]'
                  }`}
                  style={{ transform: `scaleX(${item.percent / 100})` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Answer Review with Dynamic Language & Filter */}
      <section className="rounded-2xl border border-[var(--line)] bg-white p-6 md:p-7">
        <div className="flex flex-col gap-3 border-b border-[var(--line)] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-bold tracking-tight text-[var(--navy)]">
            {t.reviewTitle}
          </h2>
          <div className="flex flex-wrap gap-1 rounded-lg bg-[#f2f5fa] p-1">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  filter === opt.id
                    ? 'bg-white text-[var(--navy)] shadow-sm'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {opt.label}{' '}
                <span className="font-mono-num opacity-75">({opt.count})</span>
              </button>
            ))}
          </div>
        </div>

        {filteredIndices.length === 0 ? (
          <p className="py-8 text-center text-sm text-[var(--muted)]">
            {t.reviewEmpty}
          </p>
        ) : (
          <div className="divide-y divide-[var(--line)]">
            {filteredIndices.map((idx) => {
              const question = questions[idx];
              const selected = answers[idx] ?? null;
              const isCorrect = selected === question.answer;
              const isUnanswered = selected === null;
              const prompt = lang === 'am' ? question.am : question.q;
              const opts = lang === 'am' ? question.optsAm : question.options;
              const explanation =
                lang === 'am' ? question.explanationAm : question.explanation;
              const chosenText = isUnanswered
                ? t.notAnswered
                : `${String.fromCharCode(65 + selected)}. ${opts[selected]}`;
              const correctText = `${String.fromCharCode(65 + question.answer)}. ${
                opts[question.answer]
              }`;

              return (
                <article key={question.id} className="py-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
                    <span className="font-mono-num font-semibold">#{idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{topics[question.topicId]}</span>
                    <span aria-hidden="true">·</span>
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[var(--good)]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.correctLabel}
                      </span>
                    ) : isUnanswered ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[var(--warn)]">
                        <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.unansweredLabel}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-semibold text-[var(--bad)]">
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.incorrectLabel}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-base font-bold leading-snug text-[var(--navy)]">
                    {prompt}
                  </h3>

                  <div className="mt-3 space-y-1.5 text-sm leading-relaxed">
                    <p>
                      <span className="font-semibold text-[var(--ink)]">
                        {t.yourAnswer}
                      </span>{' '}
                      <span
                        className={
                          isCorrect
                            ? 'text-[var(--good)]'
                            : isUnanswered
                              ? 'text-[var(--warn)]'
                              : 'text-[var(--bad)]'
                        }
                      >
                        {chosenText}
                      </span>
                    </p>
                    {!isCorrect && (
                      <p>
                        <span className="font-semibold text-[var(--ink)]">
                          {t.correctAnswer}
                        </span>{' '}
                        <span className="text-[var(--good)]">{correctText}</span>
                      </p>
                    )}
                    <p className="pt-1 text-[var(--muted)]">
                      <span className="font-semibold text-[var(--ink)]">
                        {t.explanation}
                      </span>{' '}
                      {explanation}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
