import { useState, useMemo } from 'react';
import type {
  ExamTrackId,
  MockTest,
  ActiveQuizSession,
  TestAttempt,
} from '../types/bharatprep';
import { EXAM_TRACKS } from '../data/mockTests';

interface MockTestsViewProps {
  mockTests: MockTest[];
  activeSessions: Record<string, ActiveQuizSession>;
  attempts: TestAttempt[];
  onStartTest: (testId: string) => void;
  onViewAttempt: (attempt: TestAttempt) => void;
}

type StatusFilter = 'all' | 'ready' | 'in_progress' | 'completed';

export function MockTestsView({
  mockTests,
  activeSessions,
  attempts,
  onStartTest,
  onViewAttempt,
}: MockTestsViewProps) {
  const [track, setTrack] = useState<ExamTrackId>('all');
  const [status, setStatus] = useState<StatusFilter>('all');

  const latestAttemptByTest = useMemo(() => {
    const map: Record<string, TestAttempt> = {};
    for (const attempt of attempts) {
      if (!map[attempt.testId]) {
        map[attempt.testId] = attempt;
      }
    }
    return map;
  }, [attempts]);

  const filteredTests = useMemo(() => {
    return mockTests.filter((test) => {
      if (track !== 'all' && test.exam !== track) return false;
      const hasSession = Boolean(activeSessions[test.id]);
      const hasAttempt = Boolean(latestAttemptByTest[test.id]);
      if (status === 'in_progress') return hasSession;
      if (status === 'completed') return hasAttempt;
      if (status === 'ready') return !hasSession && !hasAttempt;
      return true;
    });
  }, [mockTests, track, status, activeSessions, latestAttemptByTest]);

  const statusTabs: { id: StatusFilter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'ready', label: 'Ready' },
    { id: 'in_progress', label: 'In Progress' },
    { id: 'completed', label: 'Completed' },
  ];

  return (
    <main className="flex-1 pb-24 md:pb-12">
      <div className="max-w-md md:max-w-5xl mx-auto px-page-margin md:px-gutter-lg py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg">
        <header className="flex flex-col gap-gutter-xs border-b border-outline pb-gutter-md">
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
            TIMED PRACTICE
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-headline-lg text-on-surface">
            Mock Tests &amp; PYQ Bank
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-2xl">
            Bilingual exam-mode tests with negative marking, question palette navigation, and saved progress.
          </p>
        </header>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar py-0.5">
            {EXAM_TRACKS.map((t) => {
              const active = track === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTrack(t.id)}
                  className={`shrink-0 rounded-full px-gutter-md py-1.5 font-label text-label-md whitespace-nowrap min-h-[36px] ${
                    active
                      ? 'bg-primary text-on-primary border border-primary'
                      : 'bg-surface-card text-on-surface border border-outline hover:border-outline-strong'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-container border border-outline self-start">
            {statusTabs.map((s) => {
              const active = status === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStatus(s.id)}
                  className={`rounded-full px-3 py-1 font-label text-label-sm whitespace-nowrap transition-colors duration-100 ease-out ${
                    active
                      ? 'bg-surface-card text-on-surface border border-outline'
                      : 'text-on-surface-variant hover:text-on-surface border border-transparent'
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredTests.length === 0 ? (
          <div className="rounded-md bg-surface-card border border-outline p-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
            <p className="font-body text-body-md text-on-surface-variant">
              No mock tests match the selected track and status filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setTrack('all');
                setStatus('all');
              }}
              className="font-label text-label-md text-primary hover:underline"
            >
              Show all tests
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {filteredTests.map((test) => {
              const session = activeSessions[test.id];
              const lastAttempt = latestAttemptByTest[test.id];
              const answered = session ? Object.keys(session.answers).length : 0;

              return (
                <article
                  key={test.id}
                  className="rounded-md bg-surface-card border border-outline p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-mono text-mono-sm text-secondary uppercase">
                        {test.examLabel}
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        {test.bilingualLabel}
                      </span>
                    </div>
                    <h2 className="font-headline text-headline-md text-on-surface">
                      {test.title}
                    </h2>
                    <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                      {test.metaLine}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant pt-1">
                      {test.summary}
                    </p>
                    {session && (
                      <p className="font-mono text-mono-sm text-secondary pt-1 tabular-nums">
                        Saved progress: {answered} / {test.questions.length} answered
                      </p>
                    )}
                    {lastAttempt && !session && (
                      <p className="font-mono text-mono-sm text-success pt-1 tabular-nums">
                        Last score: {lastAttempt.score.toFixed(2)} / {lastAttempt.maxScore} ·{' '}
                        {lastAttempt.accuracy}% accuracy
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => onStartTest(test.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-primary text-on-primary px-gutter-md py-2.5 font-label text-label-md hover:opacity-90 min-h-[44px]"
                    >
                      <span>
                        {session ? 'Resume Test' : lastAttempt ? 'Retake Test' : 'Start Test'}
                      </span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                    {lastAttempt && (
                      <button
                        type="button"
                        onClick={() => onViewAttempt(lastAttempt)}
                        className="rounded-full bg-surface text-on-surface border border-outline px-gutter-md py-2.5 font-label text-label-md hover:border-outline-strong min-h-[44px] whitespace-nowrap"
                      >
                        Solutions
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
