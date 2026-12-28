import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flag,
  Pause,
  Play,
  XCircle,
} from 'lucide-react';
import { useEffect } from 'react';
import type { ExamMode, Language, Question } from '../types/exam';
import { TOPIC_LABELS, UI } from '../data/translations';
import {
  countAnswered,
  formatTime,
  getProgressPercent,
} from '../utils/examLogic';

interface ExamViewProps {
  lang: Language;
  mode: ExamMode;
  questions: Question[];
  currentIndex: number;
  answers: Array<number | null>;
  flaggedIds: string[];
  secondsLeft: number;
  paused: boolean;
  onSelectAnswer: (optionIndex: number) => void;
  onClearAnswer: () => void;
  onToggleFlag: () => void;
  onJump: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onTogglePause: () => void;
  onRequestSubmit: () => void;
  onExitToSetup: () => void;
}

export function ExamView({
  lang,
  mode,
  questions,
  currentIndex,
  answers,
  flaggedIds,
  secondsLeft,
  paused,
  onSelectAnswer,
  onClearAnswer,
  onToggleFlag,
  onJump,
  onPrev,
  onNext,
  onTogglePause,
  onRequestSubmit,
  onExitToSetup,
}: ExamViewProps) {
  const t = UI[lang];
  const topics = TOPIC_LABELS[lang];
  const current = questions[currentIndex];
  const selected = answers[currentIndex] ?? null;
  const isFlagged = flaggedIds.includes(current.id);
  const answeredCount = countAnswered(answers);
  const progress = getProgressPercent(currentIndex, questions.length);
  const isLast = currentIndex === questions.length - 1;
  const isPracticeRevealed = mode === 'practice' && selected !== null;
  const promptText = lang === 'am' ? current.am : current.q;
  const options = lang === 'am' ? current.optsAm : current.options;
  const explanationText =
    lang === 'am' ? current.explanationAm : current.explanation;
  const lowTime = mode === 'timed' && secondsLeft <= 60;

  // Keyboard shortcuts for fast exam navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'SELECT' ||
          target.tagName === 'TEXTAREA' ||
          (target.tagName === 'INPUT' && (target as HTMLInputElement).type !== 'radio'))
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;

      const key = e.key.toLowerCase();
      if (key === 'arrowleft' && currentIndex > 0) {
        e.preventDefault();
        onPrev();
      } else if (key === 'arrowright' && !isLast) {
        e.preventDefault();
        onNext();
      } else if (key === 'f') {
        e.preventDefault();
        onToggleFlag();
      } else if (['a', 'b', 'c', 'd'].includes(key)) {
        const idx = key.charCodeAt(0) - 97;
        onSelectAnswer(idx);
      } else if (['1', '2', '3', '4'].includes(key)) {
        const idx = Number(key) - 1;
        onSelectAnswer(idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, isLast, onNext, onPrev, onSelectAnswer, onToggleFlag]);

  return (
    <div className="space-y-5">
      {/* Top context strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExitToSetup}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-[var(--muted)] transition-colors hover:bg-white hover:text-[var(--navy)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.backToSetup}</span>
        </button>
        <div className="text-xs text-[var(--muted)] tabular-nums">
          {mode === 'timed' ? t.modeTimed : t.modePractice} ·{' '}
          {t.answeredOf(answeredCount, questions.length)}
        </div>
      </div>

      {/* Main 2-column layout */}
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
        <section className="rounded-2xl border border-[var(--line)] bg-white p-5 md:p-7">
          {/* Exam Meta Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
            <div className="text-xs font-semibold text-[var(--muted)] tabular-nums">
              {t.questionLabel(currentIndex + 1, questions.length)}
              <span className="mx-2 text-[#cbd5e1]" aria-hidden="true">
                {' · '}
              </span>
              <span className="text-[var(--blue)]">{topics[current.topicId]}</span>
            </div>

            {mode === 'timed' && (
              <div className="flex items-center gap-2">
                <div
                  aria-live="polite"
                  className={`font-mono-num rounded-lg px-3 py-1.5 text-sm font-semibold ${
                    lowTime
                      ? 'bg-[var(--bad-bg)] text-[var(--bad)]'
                      : 'bg-[#f0f4ff] text-[var(--navy)]'
                  }`}
                >
                  {formatTime(secondsLeft)}
                </div>
                <button
                  type="button"
                  onClick={onTogglePause}
                  aria-label={paused ? t.resumeTimer : t.pauseTimer}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--line)] bg-white px-2.5 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[#f5f7fb]"
                >
                  {paused ? (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.resumeTimer}</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.pauseTimer}</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Progress Bar */}
          <div
            className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#edf1f7]"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full origin-left bg-[var(--blue)] transition-transform duration-200"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>

          {/* Paused Notice */}
          {paused && mode === 'timed' && (
            <div className="mt-4 rounded-xl border border-[#f2d0a0] bg-[var(--warn-bg)] px-4 py-3 text-xs font-medium text-[var(--warn)]">
              {t.pausedBanner}
            </div>
          )}

          {/* Question Prompt & Actions */}
          <div className="mt-6 flex items-start justify-between gap-4">
            <h1 className="text-lg font-bold leading-snug text-[var(--navy)] md:text-[21px]">
              {promptText}
            </h1>
            <button
              type="button"
              onClick={onToggleFlag}
              aria-pressed={isFlagged}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] ${
                isFlagged
                  ? 'border-[#e7b56b] bg-[var(--warn-bg)] text-[var(--warn)]'
                  : 'border-[var(--line)] bg-white text-[var(--muted)] hover:border-[#b7c4d9] hover:text-[var(--ink)]'
              }`}
            >
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isFlagged ? t.flagged : t.flag}</span>
            </button>
          </div>

          {/* Options Radio Group */}
          <fieldset className="mt-5 space-y-2.5">
            <legend className="sr-only">{promptText}</legend>
            {options.map((option, index) => {
              const isSelected = selected === index;
              const isCorrectOption = current.answer === index;
              const showCorrectState = isPracticeRevealed && isCorrectOption;
              const showWrongState =
                isPracticeRevealed && isSelected && !isCorrectOption;

              let styleClass =
                'border-[var(--line)] bg-white hover:border-[#9ab2f5] hover:bg-[#f8faff]';
              if (showCorrectState) {
                styleClass = 'border-[#63bf93] bg-[var(--good-bg)]';
              } else if (showWrongState) {
                styleClass = 'border-[#df8585] bg-[var(--bad-bg)]';
              } else if (isSelected) {
                styleClass = 'border-[var(--blue)] bg-[#eef3ff]';
              }

              return (
                <label
                  key={`${current.id}-${index}`}
                  className={`flex min-h-[52px] cursor-pointer items-start gap-3 rounded-xl border px-4 py-3.5 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--blue)] ${styleClass}`}
                >
                  <input
                    type="radio"
                    name={`answer-${current.id}`}
                    value={index}
                    checked={isSelected}
                    onChange={() => onSelectAnswer(index)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[var(--blue)]"
                  />
                  <span className="flex-1 text-[15px] leading-relaxed text-[var(--ink)]">
                    <span className="font-mono-num text-sm font-semibold text-[var(--navy)]">
                      {String.fromCharCode(65 + index)}.
                    </span>{' '}
                    {option}
                  </span>
                  {showCorrectState && (
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--good)]"
                      aria-label={t.correctLabel}
                    />
                  )}
                  {showWrongState && (
                    <XCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--bad)]"
                      aria-label={t.incorrectLabel}
                    />
                  )}
                </label>
              );
            })}
          </fieldset>

          {/* Clear choice */}
          {selected !== null && mode === 'timed' && (
            <div className="mt-3">
              <button
                type="button"
                onClick={onClearAnswer}
                className="cursor-pointer text-xs font-medium text-[var(--muted)] underline underline-offset-4 hover:text-[var(--ink)]"
              >
                {t.clearAnswer}
              </button>
            </div>
          )}

          {/* Instant Feedback Panel (Practice mode) */}
          {isPracticeRevealed && (
            <div
              role="status"
              className={`mt-5 rounded-xl border px-4 py-3.5 text-sm leading-relaxed ${
                selected === current.answer
                  ? 'border-[#b8e5cf] bg-[var(--good-bg)] text-[#124d31]'
                  : 'border-[#f1c4c4] bg-[var(--bad-bg)] text-[#6e1f1f]'
              }`}
            >
              <div className="font-bold">
                {selected === current.answer ? t.correctLabel : t.incorrectLabel}
              </div>
              <p className="mt-1 text-[var(--ink)]">
                <span className="font-semibold">{t.explanation}</span>{' '}
                {explanationText}
              </p>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={onPrev}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#eef2f7] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[#e1e7f0] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t.previous}</span>
            </button>

            <div className="flex items-center gap-2.5">
              {!isLast ? (
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--blue)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--blue-dark)]"
                >
                  <span>{t.next}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onRequestSubmit}
                  className="cursor-pointer rounded-xl bg-[var(--blue)] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[var(--blue-dark)]"
                >
                  {t.submit}
                </button>
              )}
            </div>
          </div>

          <p className="mt-4 hidden text-xs text-[var(--muted)] sm:block">
            {t.shortcutHint}
          </p>
        </section>

        {/* Sidebar Question Navigator */}
        <aside className="order-first rounded-2xl border border-[var(--line)] bg-white p-5 lg:order-none">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[var(--navy)]">
              {t.navigatorTitle}
            </h2>
            <span className="font-mono-num text-xs text-[var(--muted)]">
              {answeredCount}/{questions.length}
            </span>
          </div>

          <div className="mt-3.5 grid max-h-72 grid-cols-6 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-10 lg:grid-cols-5">
            {questions.map((question, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = answers[idx] !== null;
              const isQFlagged = flaggedIds.includes(question.id);

              let btnClass =
                'border-[var(--line)] bg-white text-[var(--muted)] hover:border-[#a2b6d9]';
              let stateLabel = t.legendUnanswered;
              if (isCurrent) {
                btnClass = 'border-[var(--blue)] bg-[var(--blue)] text-white';
                stateLabel = isAnswered ? t.legendAnswered : t.legendUnanswered;
              } else if (isQFlagged) {
                btnClass = 'border-[#e7b56b] bg-[var(--warn-bg)] text-[var(--warn)]';
                stateLabel = t.legendFlagged;
              } else if (isAnswered) {
                btnClass = 'border-[#7ecba5] bg-[var(--good-bg)] text-[var(--good)]';
                stateLabel = t.legendAnswered;
              }

              return (
                <button
                  key={question.id}
                  type="button"
                  onClick={() => onJump(idx)}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={t.questionJumpAria(idx + 1, stateLabel)}
                  className={`relative flex h-9 cursor-pointer items-center justify-center rounded-lg border font-mono-num text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] ${btnClass}`}
                >
                  {idx + 1}
                  {isQFlagged && (
                    <span
                      className={`absolute top-1 right-1 h-1.5 w-1.5 rounded-full ${
                        isCurrent ? 'bg-[#ffe0a3]' : 'bg-[var(--warn)]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[var(--line)] pt-3.5 text-[11px] text-[var(--muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[3px] border border-[#7ecba5] bg-[var(--good-bg)]" aria-hidden="true" />
              {t.legendAnswered}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[3px] border border-[#e7b56b] bg-[var(--warn-bg)]" aria-hidden="true" />
              {t.legendFlagged}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[3px] border border-[var(--line)] bg-white" aria-hidden="true" />
              {t.legendUnanswered}
            </span>
          </div>

          <p className="mt-3 rounded-xl bg-[#f5f7fb] p-3 text-xs leading-relaxed text-[var(--muted)]">
            {mode === 'practice' ? t.practiceNote : t.timedNote}
          </p>

          {!isLast && (
            <button
              type="button"
              onClick={onRequestSubmit}
              className="mt-3.5 w-full cursor-pointer rounded-xl border border-[var(--line)] bg-white px-4 py-2.5 text-xs font-bold text-[var(--navy)] transition-colors hover:bg-[#f2f5fb]"
            >
              {t.submit}
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}
