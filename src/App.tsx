import { useCallback, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import type {
  AttemptRecord,
  ExamMode,
  ExamResult,
  Language,
  Question,
  SavedExamSession,
  Screen,
  StudentRecord,
  TopicId,
} from './types/exam';
import { QUESTIONS } from './data/questions';
import { UI } from './data/translations';
import {
  calculateExamResult,
  computeExamDurationSeconds,
  filterQuestions,
  shuffleQuestions,
  toggleFlagId,
} from './utils/examLogic';
import { isOwnerEmail } from './utils/authValidation';
import { loadLanguage, saveLanguage } from './utils/storage';
import { clearStudentDraft, loadStudentDraft, saveStudentDraft } from './utils/miniDb';
import { auth, googleProvider } from './utils/firebase';
import {
  fetchStudentAttempts,
  fetchStudentProfile,
  recordActivityStart,
  saveExamAttempt,
} from './utils/firestoreDb';
import { TopBar } from './components/TopBar';
import { AuthView } from './components/AuthView';
import { SetupView } from './components/SetupView';
import { ExamView } from './components/ExamView';
import { ResultsView } from './components/ResultsView';
import { AdminView } from './components/AdminView';
import { ConfirmSubmitDialog } from './components/ConfirmSubmitDialog';
import { ErrorBoundary } from './components/ErrorBoundary';

function AppShell() {
  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [student, setStudent] = useState<StudentRecord | null>(null);
  const [screen, setScreen] = useState<Screen>('auth');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [mode, setMode] = useState<ExamMode>('timed');
  const [topicId, setTopicId] = useState<TopicId>('all');
  const [shuffle, setShuffle] = useState(false);

  const [sessionQuestions, setSessionQuestions] = useState<Question[]>(QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Array<number | null>>(() =>
    Array(QUESTIONS.length).fill(null),
  );
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [totalSeconds, setTotalSeconds] = useState(() =>
    computeExamDurationSeconds(QUESTIONS.length),
  );
  const [secondsLeft, setSecondsLeft] = useState(() =>
    computeExamDurationSeconds(QUESTIONS.length),
  );
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [paused, setPaused] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [result, setResult] = useState<ExamResult | null>(null);

  const [history, setHistory] = useState<AttemptRecord[]>([]);
  const [savedSession, setSavedSession] = useState<SavedExamSession | null>(null);

  const finishedRef = useRef(false);
  const t = UI[lang];
  const isOwner = isOwnerEmail(firebaseUser?.email, firebaseUser?.emailVerified);

  // Sync <html lang> with selected language so Noto Sans Ethiopic activates
  useEffect(() => {
    document.documentElement.lang = lang;
    saveLanguage(lang);
  }, [lang]);

  // Listen to Firebase Auth state and load student profile + attempts
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthError('');

      if (!user) {
        setStudent(null);
        setHistory([]);
        setSavedSession(null);
        setResult(null);
        setScreen('auth');
        setAuthReady(true);
        return;
      }

      const ownerAccount = isOwnerEmail(user.email, user.emailVerified);
      void (async () => {
        try {
          const profile = await fetchStudentProfile(user.uid);
          if (profile) {
            setStudent(profile);
            setSavedSession(loadStudentDraft(profile.uid));
            const attempts = await fetchStudentAttempts(user.uid);
            setHistory(attempts);
            setScreen(ownerAccount ? 'admin' : 'setup');
          } else {
            setStudent(null);
            setHistory([]);
            setSavedSession(null);
            setScreen(ownerAccount ? 'admin' : 'auth');
          }
        } catch (err) {
          console.error('Failed loading signed-in profile:', err);
          setStudent(null);
          setScreen(ownerAccount ? 'admin' : 'auth');
        } finally {
          setAuthReady(true);
        }
      })();
    });
    return unsubscribe;
  }, []);

  const handleGoogleSignIn = useCallback(async () => {
    setAuthError('');
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (code === 'auth/cancelled-popup-request') {
        return;
      }
      if (code === 'auth/user-cancelled' || code === 'auth/popup-closed-by-user') {
        setAuthError(t.errGoogleCancelled);
        return;
      }
      if (code === 'auth/popup-blocked') {
        setAuthError(t.errGooglePopupBlocked);
        return;
      }
      if (code === 'auth/unauthorized-domain') {
        setAuthError(t.errGoogleUnauthorizedDomain);
        return;
      }
      console.error('Google sign-in failed:', err);
      setAuthError(t.errGoogleSignIn);
    } finally {
      setSigningIn(false);
    }
  }, [
    t.errGoogleCancelled,
    t.errGooglePopupBlocked,
    t.errGoogleSignIn,
    t.errGoogleUnauthorizedDomain,
  ]);

  const handleProfileCreated = useCallback((profile: StudentRecord) => {
    setStudent(profile);
    setHistory([]);
    setSavedSession(loadStudentDraft(profile.uid));
    setResult(null);
    setScreen('setup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLogout = useCallback(async () => {
    setConfirmOpen(false);
    setPaused(false);
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Sign out error:', err);
    }
    setStudent(null);
    setHistory([]);
    setSavedSession(null);
    setResult(null);
    setScreen('auth');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const finishExam = useCallback(
    (timeUp: boolean) => {
      if (finishedRef.current || !student) return;
      finishedRef.current = true;
      setConfirmOpen(false);
      setPaused(false);
      clearStudentDraft(student.uid);
      setSavedSession(null);

      const timeUsed =
        mode === 'timed' ? Math.max(0, totalSeconds - secondsLeft) : elapsedSeconds;

      const computed = calculateExamResult({
        questions: sessionQuestions,
        answers,
        mode,
        topicId,
        timeUsedSeconds: timeUsed,
        timeUp,
      });

      setResult(computed);
      setScreen('results');

      const attemptId = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
      const localRecord: AttemptRecord = {
        id: attemptId,
        uid: student.uid,
        studentKey: student.recordKey,
        schoolCode: student.schoolCode,
        studentId: student.studentId,
        studentName: student.name,
        completedAt: new Date().toISOString(),
        mode,
        topicId,
        correct: computed.correct,
        total: computed.total,
        percent: computed.percent,
        passed: computed.passed,
        timeUsedSeconds: computed.timeUsedSeconds,
        breakdown: computed.breakdown,
      };
      setHistory((prev) => [localRecord, ...prev]);

      void (async () => {
        try {
          const updatedStudent = await saveExamAttempt(student, localRecord);
          setStudent(updatedStudent);
        } catch (err) {
          console.error('Failed to persist exam attempt to Firestore:', err);
        }
      })();

      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [
      answers,
      elapsedSeconds,
      mode,
      secondsLeft,
      sessionQuestions,
      student,
      topicId,
      totalSeconds,
    ],
  );

  const startExam = useCallback(
    (overrideMode?: ExamMode, overrideTopic?: TopicId, overrideShuffle?: boolean) => {
      const activeMode = overrideMode ?? mode;
      const activeTopic = overrideTopic ?? topicId;
      const activeShuffle = overrideShuffle ?? shuffle;

      const base = filterQuestions(QUESTIONS, activeTopic);
      const list = activeShuffle ? shuffleQuestions(base) : base;
      const duration = computeExamDurationSeconds(list.length);

      finishedRef.current = false;
      setMode(activeMode);
      setTopicId(activeTopic);
      setSessionQuestions(list);
      setCurrentIndex(0);
      setAnswers(Array(list.length).fill(null));
      setFlaggedIds([]);
      setTotalSeconds(duration);
      setSecondsLeft(duration);
      setElapsedSeconds(0);
      setPaused(false);
      setConfirmOpen(false);
      setResult(null);
      setScreen('exam');

      if (student) {
        void recordActivityStart(student.uid, activeMode, activeTopic);
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [mode, shuffle, student, topicId],
  );

  // Accurate countdown timer (timed mode) & elapsed counter (practice mode)
  useEffect(() => {
    if (screen !== 'exam' || paused) return;

    const id = window.setInterval(() => {
      if (mode === 'timed') {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(id);
            return 0;
          }
          return prev - 1;
        });
      } else {
        setElapsedSeconds((prev) => prev + 1);
      }
    }, 1000);

    return () => window.clearInterval(id);
  }, [mode, paused, screen]);

  // Auto-submit when countdown hits zero
  useEffect(() => {
    if (screen === 'exam' && mode === 'timed' && secondsLeft === 0 && !finishedRef.current) {
      finishExam(true);
    }
  }, [finishExam, mode, screen, secondsLeft]);

  // Persist active exam draft locally per Firebase UID (avoids Firestore write amplification)
  useEffect(() => {
    if (screen !== 'exam' || finishedRef.current || !student) return;
    const payload: SavedExamSession = {
      mode,
      topicId,
      questionIds: sessionQuestions.map((q) => q.id),
      currentIndex,
      answers,
      flaggedIds,
      secondsLeft,
      totalSeconds,
    };
    saveStudentDraft(student.uid, payload);
    setSavedSession(payload);
  }, [
    answers,
    currentIndex,
    flaggedIds,
    mode,
    screen,
    secondsLeft,
    sessionQuestions,
    student,
    topicId,
    totalSeconds,
  ]);

  const handleResumeSession = () => {
    if (!savedSession || !student) return;
    const lookup = new Map(QUESTIONS.map((q) => [q.id, q]));
    const restored = savedSession.questionIds
      .map((id) => lookup.get(id))
      .filter((q): q is Question => Boolean(q));

    if (restored.length === 0) {
      clearStudentDraft(student.uid);
      setSavedSession(null);
      return;
    }

    finishedRef.current = false;
    setMode(savedSession.mode);
    setTopicId(savedSession.topicId);
    setSessionQuestions(restored);
    setCurrentIndex(Math.min(savedSession.currentIndex, restored.length - 1));
    setAnswers(savedSession.answers.slice(0, restored.length));
    setFlaggedIds(savedSession.flaggedIds);
    setTotalSeconds(savedSession.totalSeconds);
    setSecondsLeft(
      savedSession.mode === 'timed'
        ? Math.max(10, savedSession.secondsLeft)
        : savedSession.secondsLeft,
    );
    setElapsedSeconds(Math.max(0, savedSession.totalSeconds - savedSession.secondsLeft));
    setPaused(false);
    setResult(null);
    setScreen('exam');
    void recordActivityStart(student.uid, savedSession.mode, savedSession.topicId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDiscardSession = () => {
    if (!student) return;
    clearStudentDraft(student.uid);
    setSavedSession(null);
  };

  const handleSelectAnswer = useCallback(
    (optionIndex: number) => {
      setAnswers((prev) => {
        const next = [...prev];
        next[currentIndex] = optionIndex;
        return next;
      });
    },
    [currentIndex],
  );

  const handleClearAnswer = useCallback(() => {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = null;
      return next;
    });
  }, [currentIndex]);

  const handleToggleFlag = useCallback(() => {
    const q = sessionQuestions[currentIndex];
    if (!q) return;
    setFlaggedIds((prev) => toggleFlagId(prev, q.id));
  }, [currentIndex, sessionQuestions]);

  const answeredCount = answers.reduce<number>(
    (sum, v) => sum + (v !== null ? 1 : 0),
    0,
  );

  return (
    <div className="flex min-h-screen flex-col bg-[var(--paper)] text-[var(--ink)]">
      <TopBar
        lang={lang}
        isAuthenticated={Boolean(firebaseUser)}
        hasStudentProfile={Boolean(student)}
        isOwner={isOwner}
        onChangeLang={setLang}
        onGoSetup={() => {
          setConfirmOpen(false);
          if (student) setScreen('setup');
          else if (isOwner) setScreen('admin');
          else setScreen('auth');
        }}
        onOpenAdmin={() => {
          if (isOwner) setScreen('admin');
        }}
        onLogout={() => void handleLogout()}
      />

      <main className="mx-auto w-full max-w-[1140px] flex-1 px-4 py-7 md:px-6 md:py-9">
        {!authReady ? (
          <div className="flex min-h-[300px] items-center justify-center text-sm font-medium text-[var(--muted)]">
            {t.loadingSession}
          </div>
        ) : (
          <>
            {screen === 'auth' && (
              <AuthView
                lang={lang}
                firebaseUser={firebaseUser}
                isOwner={isOwner}
                onGoogleSignIn={handleGoogleSignIn}
                onProfileCreated={handleProfileCreated}
                onOpenOwnerDashboard={() => setScreen('admin')}
                onSignOut={() => void handleLogout()}
                authError={authError}
                signingIn={signingIn}
              />
            )}

            {screen === 'setup' && student && (
              <SetupView
                lang={lang}
                student={student}
                mode={mode}
                topicId={topicId}
                shuffle={shuffle}
                savedSession={savedSession}
                history={history}
                onChangeMode={setMode}
                onChangeTopic={setTopicId}
                onToggleShuffle={setShuffle}
                onStartExam={() => startExam()}
                onResumeSession={handleResumeSession}
                onDiscardSession={handleDiscardSession}
              />
            )}

            {screen === 'exam' && student && sessionQuestions[currentIndex] && (
              <ExamView
                lang={lang}
                mode={mode}
                questions={sessionQuestions}
                currentIndex={currentIndex}
                answers={answers}
                flaggedIds={flaggedIds}
                secondsLeft={secondsLeft}
                paused={paused}
                onSelectAnswer={handleSelectAnswer}
                onClearAnswer={handleClearAnswer}
                onToggleFlag={handleToggleFlag}
                onJump={setCurrentIndex}
                onPrev={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                onNext={() =>
                  setCurrentIndex((i) => Math.min(sessionQuestions.length - 1, i + 1))
                }
                onTogglePause={() => setPaused((p) => !p)}
                onRequestSubmit={() => setConfirmOpen(true)}
                onExitToSetup={() => setScreen('setup')}
              />
            )}

            {screen === 'results' && student && result && (
              <ResultsView
                lang={lang}
                result={result}
                questions={sessionQuestions}
                answers={answers}
                onRetry={() => startExam()}
                onChangeSettings={() => setScreen('setup')}
              />
            )}

            {screen === 'admin' && isOwner && (
              <AdminView
                lang={lang}
                hasStudentProfile={Boolean(student)}
                onBackToSite={() => setScreen(student ? 'setup' : 'auth')}
                onSignOut={() => void handleLogout()}
              />
            )}
          </>
        )}
      </main>

      <footer className="border-t border-[var(--line)] bg-white/60 py-5 text-center text-xs text-[var(--muted)]">
        <div className="mx-auto max-w-[1140px] px-4">{t.footerNote}</div>
      </footer>

      <ConfirmSubmitDialog
        open={confirmOpen}
        lang={lang}
        answeredCount={answeredCount}
        totalCount={sessionQuestions.length}
        flaggedCount={flaggedIds.length}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => finishExam(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppShell />
    </ErrorBoundary>
  );
}
