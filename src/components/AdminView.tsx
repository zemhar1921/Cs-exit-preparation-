import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Download, LogOut, RefreshCw, Search, Trash2 } from 'lucide-react';
import type { AttemptRecord, Language, StudentRecord } from '../types/exam';
import { TOPIC_LABELS, UI } from '../data/translations';
import { escapeCsvCell } from '../utils/authValidation';
import { formatTime } from '../utils/examLogic';
import {
  buildOwnerBackupJson,
  deleteAttemptAsOwner,
  fetchAllAttemptsForOwner,
  fetchAllStudentsForOwner,
} from '../utils/firestoreDb';

interface AdminViewProps {
  lang: Language;
  hasStudentProfile: boolean;
  onBackToSite: () => void;
  onSignOut: () => void;
}

export function AdminView({
  lang,
  hasStudentProfile,
  onBackToSite,
  onSignOut,
}: AdminViewProps) {
  const t = UI[lang];
  const topics = TOPIC_LABELS[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [modeFilter, setModeFilter] = useState<'all' | 'timed' | 'practice'>('all');
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [allResults, setAllResults] = useState<AttemptRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [fetchedStudents, fetchedAttempts] = await Promise.all([
        fetchAllStudentsForOwner(),
        fetchAllAttemptsForOwner(),
      ]);
      setStudents(fetchedStudents);
      setAllResults(fetchedAttempts);
    } catch (err) {
      console.error('Owner dashboard load failed:', err);
      setError(t.adminLoadError);
    } finally {
      setLoading(false);
    }
  }, [t.adminLoadError]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const examCount = useMemo(
    () => allResults.filter((r) => r.mode === 'timed').length,
    [allResults],
  );
  const studyCount = useMemo(
    () => allResults.filter((r) => r.mode === 'practice').length,
    [allResults],
  );

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.studentId.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q),
    );
  }, [searchQuery, students]);

  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allResults.filter((r) => {
      if (modeFilter !== 'all' && r.mode !== modeFilter) return false;
      if (!q) return true;
      return (
        r.studentId.toLowerCase().includes(q) ||
        r.studentName.toLowerCase().includes(q) ||
        topics[r.topicId].toLowerCase().includes(q)
      );
    });
  }, [allResults, modeFilter, searchQuery, topics]);

  const formatDateTime = (iso: string) =>
    new Date(iso).toLocaleString(lang === 'am' ? 'am-ET' : 'en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  const handleDeleteAttempt = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteAttemptAsOwner(id);
      setAllResults((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error('Failed to delete attempt:', err);
      setError(t.adminLoadError);
    } finally {
      setDeletingId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Student ID',
      'Name',
      'Email',
      'Total Attempts',
      'Study Sessions',
      'Best Score (%)',
      'Last Activity Mode',
      'Last Activity Topic',
      'Last Active At',
      'Registered',
    ];
    const rows = students.map((s) => [
      s.studentId,
      s.name,
      s.email,
      s.totalAttempts,
      s.studySessionsCount,
      s.totalAttempts > 0 ? s.bestPercent : '',
      s.lastActivityMode,
      s.lastActivityTopic,
      s.lastActivityAt,
      s.createdAt,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => escapeCsvCell(cell)).join(','))
      .join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'cs-exit-prep-students.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    const blob = new Blob([buildOwnerBackupJson(students, allResults)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'cs-exit-prep-cloud-backup.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[var(--navy)]">
            {t.adminTitle}
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">{t.adminCloudSubtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void loadData()}
            disabled={loading}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--line)] bg-white px-3.5 py-2.5 text-sm font-semibold text-[var(--navy)] transition-colors hover:bg-[#f5f7fb] disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>{t.adminRefresh}</span>
          </button>
          {hasStudentProfile && (
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#eef2f7] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[#e1e7f0]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t.adminBackToSite}</span>
            </button>
          )}
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-[#f5c2c2] bg-[#fff5f5] px-4 py-3 text-xs font-semibold text-[var(--bad)]">
          {error}
        </div>
      )}

      {/* Overview Stats */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="flex items-baseline justify-between rounded-2xl border border-[var(--line)] bg-white px-5 py-4 sm:block">
          <div className="font-mono-num text-2xl font-semibold text-[var(--navy)]">
            {students.length}
          </div>
          <div className="mt-0.5 text-xs text-[var(--muted)]">
            {t.adminStudentsStat}
          </div>
        </div>
        <div className="flex items-baseline justify-between rounded-2xl border border-[var(--line)] bg-white px-5 py-4 sm:block">
          <div className="font-mono-num text-2xl font-semibold text-[var(--blue)]">
            {examCount}
          </div>
          <div className="mt-0.5 text-xs text-[var(--muted)]">
            {t.adminTimedExamsStat}
          </div>
        </div>
        <div className="flex items-baseline justify-between rounded-2xl border border-[var(--line)] bg-white px-5 py-4 sm:block">
          <div className="font-mono-num text-2xl font-semibold text-[var(--navy)]">
            {studyCount}
          </div>
          <div className="mt-0.5 text-xs text-[var(--muted)]">
            {t.adminStudySessionsStat}
          </div>
        </div>
      </section>

      {/* Students Table */}
      <section className="rounded-2xl border border-[var(--line)] bg-white p-6">
        <div className="flex flex-col gap-3 border-b border-[var(--line)] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-[var(--navy)]">
              {t.adminTableHeading}
            </h2>
            <p className="mt-1 text-xs text-[var(--muted)]">{t.adminCloudTableNote}</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.adminSearchPlaceholder}
              aria-label={t.adminSearchPlaceholder}
              className="w-full rounded-lg border border-[var(--line)] bg-white py-2 pr-3 pl-9 text-xs text-[var(--ink)] focus:border-[var(--blue)] focus:outline-2 focus:outline-offset-0 focus:outline-[#b7cdfb]"
            />
          </div>
        </div>

        <div className="mt-2 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--line)] text-xs font-semibold text-[var(--muted)]">
                <th className="py-3 pr-4 whitespace-nowrap">{t.adminColSchool}</th>
                <th className="py-3 pr-4 whitespace-nowrap">{t.adminColId}</th>
                <th className="py-3 pr-4 whitespace-nowrap">{t.adminColName}</th>
                <th className="py-3 pr-4 whitespace-nowrap">{t.adminColEmail}</th>
                <th className="py-3 pr-4 text-right whitespace-nowrap">
                  {t.adminColAttempts}
                </th>
                <th className="py-3 pr-4 text-right whitespace-nowrap">
                  {t.adminColStudy}
                </th>
                <th className="py-3 pr-4 text-right whitespace-nowrap">
                  {t.adminColBest}
                </th>
                <th className="py-3 whitespace-nowrap">{t.adminColLastActive}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {filteredStudents.map((student) => {
                const activityLabel =
                  student.lastActivityMode === 'none'
                    ? '—'
                    : `${student.lastActivityMode === 'timed' ? t.modeTimedShort : t.modePracticeShort} · ${
                        student.lastActivityTopic === 'none'
                          ? ''
                          : topics[student.lastActivityTopic]
                      }`;

                return (
                  <tr key={student.uid} className="text-[13px]">
                    <td className="py-3 pr-4 font-mono-num text-[var(--muted)]">
                      •••••
                    </td>
                    <td className="py-3 pr-4 font-mono-num font-medium text-[var(--navy)]">
                      {student.studentId}
                    </td>
                    <td className="py-3 pr-4 font-medium text-[var(--ink)]">
                      {student.name}
                    </td>
                    <td className="py-3 pr-4 text-[var(--muted)]">{student.email}</td>
                    <td className="py-3 pr-4 text-right font-mono-num text-[var(--ink)]">
                      {student.totalAttempts}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono-num text-[var(--ink)]">
                      {student.studySessionsCount}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono-num font-semibold">
                      {student.totalAttempts > 0 ? (
                        <span
                          className={
                            student.bestPercent >= 70
                              ? 'text-[var(--good)]'
                              : 'text-[var(--bad)]'
                          }
                        >
                          {student.bestPercent}%
                        </span>
                      ) : (
                        <span className="text-[var(--muted)]">—</span>
                      )}
                    </td>
                    <td className="py-3 whitespace-nowrap text-xs text-[var(--muted)]">
                      {student.lastActivityMode === 'none' ? (
                        '—'
                      ) : (
                        <div>
                          <div className="font-medium text-[var(--ink)]">
                            {activityLabel}
                          </div>
                          <div>{formatDateTime(student.lastActivityAt)}</div>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {!loading && filteredStudents.length === 0 && (
          <p className="py-6 text-sm text-[var(--muted)]">{t.adminEmptyStudentsCloud}</p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--line)] pt-4">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#eef2f7] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[#e1e7f0]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.adminExportCsv}</span>
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#eef2f7] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[#e1e7f0]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.adminExportJson}</span>
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--line)] bg-white px-4 py-2 text-xs font-semibold text-[var(--navy)] transition-colors hover:bg-[#f5f7fb]"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.logoutButton}</span>
          </button>
        </div>
      </section>

      {/* Recent Results & Study Sessions Table */}
      <section className="rounded-2xl border border-[var(--line)] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
          <h2 className="text-lg font-bold tracking-tight text-[var(--navy)]">
            {t.adminRecentResultsHeading}
          </h2>
          <div className="inline-flex rounded-lg bg-[#f1f4f9] p-1 text-xs font-semibold">
            {(['all', 'timed', 'practice'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setModeFilter(m)}
                className={`cursor-pointer rounded-md px-3 py-1.5 transition-colors ${
                  modeFilter === m
                    ? 'bg-white text-[var(--navy)] shadow-sm'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {m === 'all' ? t.filterAll : m === 'timed' ? t.modeTimedShort : t.modePracticeShort}
              </button>
            ))}
          </div>
        </div>

        {!loading && filteredResults.length === 0 ? (
          <p className="py-6 text-sm text-[var(--muted)]">{t.adminEmptyResults}</p>
        ) : (
          <div className="mt-2 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--line)] text-xs font-semibold text-[var(--muted)]">
                  <th className="py-3 pr-4 whitespace-nowrap">{t.adminColId}</th>
                  <th className="py-3 pr-4 whitespace-nowrap">{t.adminColName}</th>
                  <th className="py-3 pr-4 whitespace-nowrap">{t.historyColTopic}</th>
                  <th className="py-3 pr-4 whitespace-nowrap">{t.historyColMode}</th>
                  <th className="py-3 pr-4 text-right whitespace-nowrap">
                    {t.historyColScore}
                  </th>
                  <th className="py-3 pr-4 text-right whitespace-nowrap">
                    {t.historyColTime}
                  </th>
                  <th className="py-3 pr-4 whitespace-nowrap">{t.historyColDate}</th>
                  <th className="py-3 text-right whitespace-nowrap" aria-label={t.adminDeleteAttempt} />
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {filteredResults.slice(0, 100).map((r) => (
                  <tr key={r.id} className="text-[13px]">
                    <td className="py-3 pr-4 font-mono-num font-medium text-[var(--navy)]">
                      {r.studentId}
                    </td>
                    <td className="py-3 pr-4 text-[var(--ink)]">{r.studentName}</td>
                    <td className="py-3 pr-4 text-[var(--muted)]">
                      {topics[r.topicId]}
                    </td>
                    <td className="py-3 pr-4 text-[var(--muted)]">
                      {r.mode === 'timed' ? t.modeTimed : t.modePractice}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono-num font-semibold">
                      <span
                        className={
                          r.passed ? 'text-[var(--good)]' : 'text-[var(--bad)]'
                        }
                      >
                        {r.correct}/{r.total} ({r.percent}%)
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-right font-mono-num text-[var(--muted)]">
                      {formatTime(r.timeUsedSeconds)}
                    </td>
                    <td className="py-3 pr-4 whitespace-nowrap text-[var(--muted)]">
                      {formatDateTime(r.completedAt)}
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        disabled={deletingId === r.id}
                        onClick={() => void handleDeleteAttempt(r.id)}
                        aria-label={t.adminDeleteAttempt}
                        className="cursor-pointer rounded-lg p-1.5 text-[var(--muted)] transition-colors hover:bg-[#fff0f0] hover:text-[var(--bad)] disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
