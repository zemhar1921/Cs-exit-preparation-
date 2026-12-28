import { useState, type FormEvent } from 'react';
import type { User } from 'firebase/auth';
import { Eye, EyeOff, KeyRound, ShieldCheck, UserPlus } from 'lucide-react';
import type { Language, StudentRecord } from '../types/exam';
import { UI } from '../data/translations';
import {
  isValidSchoolCode,
  isValidStudentId,
  isValidStudentName,
  normalizeSchoolCode,
  normalizeStudentId,
} from '../utils/authValidation';
import { registerCloudStudent } from '../utils/firestoreDb';

interface AuthViewProps {
  lang: Language;
  firebaseUser: User | null;
  isOwner: boolean;
  onGoogleSignIn: () => Promise<void>;
  onProfileCreated: (student: StudentRecord) => void;
  onOpenOwnerDashboard: () => void;
  onSignOut: () => void;
  authError: string;
  signingIn: boolean;
}

export function AuthView({
  lang,
  firebaseUser,
  isOwner,
  onGoogleSignIn,
  onProfileCreated,
  onOpenOwnerDashboard,
  onSignOut,
  authError,
  signingIn,
}: AuthViewProps) {
  const t = UI[lang];
  const [schoolCode, setSchoolCode] = useState('');
  const [studentId, setStudentId] = useState('');
  const [studentName, setStudentName] = useState(() => firebaseUser?.displayName ?? '');
  const [showSchoolCode, setShowSchoolCode] = useState(false);
  const [regError, setRegError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;
    setRegError('');

    if (!isValidSchoolCode(schoolCode)) {
      setRegError(t.errSchoolCode);
      return;
    }
    if (!isValidStudentName(studentName)) {
      setRegError(t.errStudentName);
      return;
    }
    if (!isValidStudentId(studentId)) {
      setRegError(t.errStudentId);
      return;
    }

    setSubmitting(true);
    try {
      const outcome = await registerCloudStudent({
        user: firebaseUser,
        schoolCode,
        studentId,
        name: studentName,
      });
      if (!outcome.ok) {
        if (outcome.errorKey === 'school') setRegError(t.errSchoolCode);
        else if (outcome.errorKey === 'name') setRegError(t.errStudentName);
        else if (outcome.errorKey === 'studentId') setRegError(t.errStudentId);
        else if (outcome.errorKey === 'duplicateId') setRegError(t.errDuplicateId);
        else setRegError(t.errGenericCloud);
        return;
      }
      onProfileCreated(outcome.student);
    } finally {
      setSubmitting(false);
    }
  };

  // Step 1: Google Sign-In Gate
  if (!firebaseUser) {
    return (
      <div className="mx-auto w-full max-w-[500px] py-6 md:py-12">
        <section className="rounded-3xl border border-[var(--line)] bg-white p-7 md:p-9">
          <p className="text-xs font-semibold tracking-wider text-[var(--blue)]">
            {t.authEyebrow}
          </p>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--navy)] md:text-[28px]">
            {t.authTitle}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
            {t.authCloudSubtitle}
          </p>

          <button
            type="button"
            onClick={() => void onGoogleSignIn()}
            disabled={signingIn}
            className="mt-7 flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--navy)] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#1d3450] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#FFFFFF"
                d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
              />
            </svg>
            <span>{signingIn ? t.authWorking : t.authGoogleButton}</span>
          </button>

          {authError && (
            <p role="alert" className="mt-4 text-xs font-semibold text-[var(--bad)]">
              {authError}
            </p>
          )}

          <p className="mt-5 text-[11px] leading-relaxed text-[var(--muted)]">
            {t.authCloudNote}
          </p>
        </section>
      </div>
    );
  }

  // Step 2: First-time Student Registration (School Code + Student ID)
  return (
    <div className="mx-auto w-full max-w-[540px] py-4 md:py-8">
      <section className="rounded-3xl border border-[var(--line)] bg-white p-6 md:p-8">
        <p className="text-xs font-semibold tracking-wider text-[var(--blue)]">
          {t.authCompleteProfileEyebrow}
        </p>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--navy)]">
          {t.authCompleteProfileTitle}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
          {t.signedInAs}: <span className="font-semibold text-[var(--navy)]">{firebaseUser.email}</span>
        </p>

        {isOwner && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#b9d0fb] bg-[#f1f6ff] px-4 py-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--navy)]">
              <ShieldCheck className="h-4 w-4 text-[var(--blue)]" aria-hidden="true" />
              <span>{t.ownerDetectedNote}</span>
            </div>
            <button
              type="button"
              onClick={onOpenOwnerDashboard}
              className="cursor-pointer rounded-lg bg-[var(--blue)] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[var(--blue-dark)]"
            >
              {t.ownerOpenDashboard}
            </button>
          </div>
        )}

        <form onSubmit={handleRegister} className="mt-6 space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="reg-school"
                className="flex items-center gap-1.5 text-xs font-semibold text-[var(--navy)]"
              >
                <KeyRound className="h-3.5 w-3.5 text-[var(--blue)]" aria-hidden="true" />
                <span>{t.fieldSchoolCode}</span>
              </label>
              <div className="relative">
                <input
                  id="reg-school"
                  type={showSchoolCode ? 'text' : 'password'}
                  value={schoolCode}
                  onChange={(e) => setSchoolCode(normalizeSchoolCode(e.target.value))}
                  autoComplete="off"
                  maxLength={12}
                  required
                  className="font-mono-num w-full rounded-xl border border-[var(--line)] bg-white py-2.5 pr-10 pl-3.5 text-sm uppercase text-[var(--ink)] transition-colors focus:border-[var(--blue)] focus:outline-2 focus:outline-offset-0 focus:outline-[#b7cdfb]"
                />
                <button
                  type="button"
                  onClick={() => setShowSchoolCode((v) => !v)}
                  aria-label={showSchoolCode ? t.hideSchoolCodeAria : t.showSchoolCodeAria}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-md p-1 text-[var(--muted)] hover:text-[var(--navy)]"
                >
                  {showSchoolCode ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              <p className="text-[11px] text-[var(--muted)]">{t.fieldSchoolCodeHint}</p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="reg-student-id"
                className="block text-xs font-semibold text-[var(--navy)]"
              >
                {t.fieldStudentId}
              </label>
              <input
                id="reg-student-id"
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(normalizeStudentId(e.target.value))}
                placeholder="0083/23"
                maxLength={24}
                required
                className="font-mono-num w-full rounded-xl border border-[var(--line)] bg-white px-3.5 py-2.5 text-sm uppercase text-[var(--ink)] transition-colors focus:border-[var(--blue)] focus:outline-2 focus:outline-offset-0 focus:outline-[#b7cdfb]"
              />
              <p className="text-[11px] text-[var(--muted)]">{t.fieldStudentIdHint}</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="reg-name"
              className="block text-xs font-semibold text-[var(--navy)]"
            >
              {t.fieldStudentName}
            </label>
            <input
              id="reg-name"
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              autoComplete="name"
              required
              maxLength={80}
              className="w-full rounded-xl border border-[var(--line)] bg-white px-3.5 py-2.5 text-sm text-[var(--ink)] transition-colors focus:border-[var(--blue)] focus:outline-2 focus:outline-offset-0 focus:outline-[#b7cdfb]"
            />
          </div>

          {regError && (
            <p role="alert" className="text-xs font-semibold text-[var(--bad)]">
              {regError}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--blue)] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--blue-dark)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            <span>{submitting ? t.authWorking : t.authSubmitRegister}</span>
          </button>

          <button
            type="button"
            onClick={onSignOut}
            className="w-full cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold text-[var(--muted)] transition-colors hover:bg-[#f2f5fa] hover:text-[var(--ink)]"
          >
            {t.useDifferentAccount}
          </button>
        </form>
      </section>
    </div>
  );
}
