import { useEffect, useRef } from 'react';
import type { Language } from '../types/exam';
import { UI } from '../data/translations';

interface ConfirmSubmitDialogProps {
  open: boolean;
  lang: Language;
  answeredCount: number;
  totalCount: number;
  flaggedCount: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmSubmitDialog({
  open,
  lang,
  answeredCount,
  totalCount,
  flaggedCount,
  onCancel,
  onConfirm,
}: ConfirmSubmitDialogProps) {
  const t = UI[lang];
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    cancelBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12243a]/55 p-4 backdrop-blur-[2px]"
      role="presentation"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-submit-title"
        aria-describedby="confirm-submit-desc"
        className="w-full max-w-md rounded-2xl border border-[var(--line)] bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2
          id="confirm-submit-title"
          className="text-xl font-bold tracking-tight text-[var(--ink)]"
        >
          {t.confirmTitle}
        </h2>
        <p
          id="confirm-submit-desc"
          className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]"
        >
          {t.confirmBody(answeredCount, totalCount, flaggedCount)}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-[#f5f7fb] p-3 text-center">
          <div>
            <div className="font-mono-num text-lg font-semibold text-[var(--good)]">
              {answeredCount}
            </div>
            <div className="text-xs text-[var(--muted)]">{t.legendAnswered}</div>
          </div>
          <div>
            <div className="font-mono-num text-lg font-semibold text-[var(--ink)]">
              {totalCount - answeredCount}
            </div>
            <div className="text-xs text-[var(--muted)]">{t.legendUnanswered}</div>
          </div>
          <div>
            <div className="font-mono-num text-lg font-semibold text-[var(--warn)]">
              {flaggedCount}
            </div>
            <div className="text-xs text-[var(--muted)]">{t.legendFlagged}</div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            ref={cancelBtnRef}
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-xl bg-[#eef2f7] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[#e1e7f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
          >
            {t.confirmCancel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="cursor-pointer rounded-xl bg-[var(--blue)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--blue-dark)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
          >
            {t.confirmSubmit}
          </button>
        </div>
      </div>
    </div>
  );
}
