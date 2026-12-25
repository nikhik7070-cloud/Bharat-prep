import { useState, useMemo } from 'react';
import type { StudyState, TestAttempt } from '../types/bharatprep';
import { findQuestionById } from '../data/mockTests';

interface ProfileViewProps {
  state: StudyState;
  onToggleLanguage: () => void;
  onToggleBookmark: (questionId: string) => void;
  onViewAttempt: (attempt: TestAttempt) => void;
  onResetProgress: () => void;
}

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function ProfileView({
  state,
  onToggleLanguage,
  onToggleBookmark,
  onViewAttempt,
  onResetProgress,
}: ProfileViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const avgAccuracy = useMemo(() => {
    if (state.attempts.length === 0) return 0;
    const sum = state.attempts.reduce((acc, a) => acc + a.accuracy, 0);
    return Math.round(sum / state.attempts.length);
  }, [state.attempts]);

  const savedQuestions = useMemo(() => {
    return state.bookmarkedQuestionIds
      .map((id) => findQuestionById(id))
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [state.bookmarkedQuestionIds]);

  return (
    <main className="flex-1 pb-24 md:pb-12">
      <div className="max-w-md md:max-w-5xl mx-auto px-page-margin md:px-gutter-lg py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg">
        <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-gutter-md border-b border-outline pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
              STUDY RECORD
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-headline-lg text-on-surface">
              Your Study Desk
            </h1>
          </div>

          <button
            type="button"
            onClick={onToggleLanguage}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full bg-surface-card border border-outline px-3.5 py-2 font-mono text-mono-sm text-on-surface hover:border-outline-strong min-h-[40px]"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              translate
            </span>
            <span>
              Default Language: {state.language === 'en' ? 'English' : 'हिंदी'}
            </span>
          </button>
        </header>

        {/* Key Stats */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md">
          <div className="rounded-md bg-surface-card border border-outline p-gutter-md flex flex-col gap-1">
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
              Streak
            </span>
            <span className="font-headline text-headline-lg-mobile text-secondary tabular-nums">
              {state.streakDays}d
            </span>
          </div>
          <div className="rounded-md bg-surface-card border border-outline p-gutter-md flex flex-col gap-1">
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
              Tests Taken
            </span>
            <span className="font-headline text-headline-lg-mobile text-primary tabular-nums">
              {state.attempts.length}
            </span>
          </div>
          <div className="rounded-md bg-surface-card border border-outline p-gutter-md flex flex-col gap-1">
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
              Avg Accuracy
            </span>
            <span className="font-headline text-headline-lg-mobile text-on-surface tabular-nums">
              {state.attempts.length > 0 ? `${avgAccuracy}%` : '—'}
            </span>
          </div>
          <div className="rounded-md bg-surface-card border border-outline p-gutter-md flex flex-col gap-1">
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
              Chapters Read
            </span>
            <span className="font-headline text-headline-lg-mobile text-on-surface tabular-nums">
              {state.completedChapterIds.length}
            </span>
          </div>
        </section>

        {/* Weekly Activity Chart */}
        <section className="rounded-md bg-surface-card border border-outline p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-headline text-headline-md text-on-surface">
              Weekly Practice Rhythm
            </h2>
            <span className="font-mono text-mono-sm text-on-surface-variant">
              LAST 7 DAYS
            </span>
          </div>
          <div className="grid grid-cols-7 gap-gutter-sm items-end h-28 pt-2">
            {WEEKDAYS.map((day, idx) => {
              const pct = Math.max(8, state.weeklyActivity[idx] ?? 0);
              const isToday = idx === WEEKDAYS.length - 1;
              return (
                <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end">
                  <div className="w-full max-w-[36px] bg-surface rounded-sm flex items-end h-20 overflow-hidden border border-outline">
                    <div
                      className={`w-full transition-all duration-200 ${
                        isToday ? 'bg-secondary' : 'bg-primary'
                      }`}
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="font-mono text-mono-sm text-on-surface-variant">
                    {day}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {/* Bookmarked Questions */}
          <section className="flex flex-col gap-gutter-md">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-headline text-headline-md text-on-surface">
                Bookmarked Questions
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                {savedQuestions.length} SAVED
              </span>
            </div>

            {savedQuestions.length === 0 ? (
              <div className="rounded-md bg-surface-card border border-outline p-gutter-md">
                <p className="font-body text-body-sm text-on-surface-variant">
                  Bookmark tricky questions during any mock test to revise them here later.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-gutter-sm">
                {savedQuestions.map(({ question, test }) => {
                  const copy = question[state.language];
                  return (
                    <article
                      key={question.id}
                      className="rounded-md bg-surface-card border border-outline p-gutter-md flex flex-col gap-gutter-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-mono-sm text-secondary uppercase">
                          {question.tag}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleBookmark(question.id)}
                          aria-label="Remove bookmark"
                          className="text-primary hover:text-error"
                        >
                          <span
                            className="material-symbols-outlined material-symbols-filled text-title-md"
                            aria-hidden="true"
                          >
                            bookmark
                          </span>
                        </button>
                      </div>
                      <p className="font-body text-body-sm text-on-surface">
                        {copy.intro}
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        Answer: <strong className="text-on-surface">{copy.options[question.correctIndex]}</strong> · {test.shortTitle}
                      </p>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Recent Attempts */}
          <section className="flex flex-col gap-gutter-md">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-headline text-headline-md text-on-surface">
                Attempt History
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                {state.attempts.length} TOTAL
              </span>
            </div>

            {state.attempts.length === 0 ? (
              <div className="rounded-md bg-surface-card border border-outline p-gutter-md">
                <p className="font-body text-body-sm text-on-surface-variant">
                  Complete a mock test to view your scorecards and bilingual solution reviews here.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-gutter-sm">
                {state.attempts.slice(0, 6).map((attempt) => (
                  <button
                    key={attempt.id}
                    type="button"
                    onClick={() => onViewAttempt(attempt)}
                    className="w-full text-left rounded-md bg-surface-card border border-outline p-gutter-md flex items-center justify-between gap-gutter-sm hover:border-outline-strong"
                  >
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-title text-title-md text-on-surface truncate">
                        {attempt.testTitle}
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        {attempt.score.toFixed(2)} / {attempt.maxScore} · {attempt.accuracy}% accuracy
                      </span>
                    </div>
                    <span
                      className="material-symbols-outlined text-on-surface-variant text-title-md shrink-0"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Reset Study Data */}
        <footer className="border-t border-outline pt-gutter-md flex items-center justify-between flex-wrap gap-gutter-sm">
          <span className="font-body text-body-sm text-on-surface-variant">
            Progress is saved locally in your browser.
          </span>
          {confirmReset ? (
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="font-label text-label-md text-on-surface-variant hover:text-on-surface px-3 py-1.5"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="rounded-full bg-error text-on-error px-4 py-1.5 font-label text-label-sm"
              >
                Confirm Reset
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="font-label text-label-md text-error hover:underline"
            >
              Reset local progress
            </button>
          )}
        </footer>
      </div>
    </main>
  );
}
