import { useState, useMemo } from 'react';
import type { MockTest, TestAttempt, Language } from '../types/bharatprep';

interface QuizResultsViewProps {
  test: MockTest;
  attempt: TestAttempt;
  language: Language;
  bookmarkedQuestionIds: string[];
  onToggleLanguage: () => void;
  onToggleBookmark: (questionId: string) => void;
  onRetake: () => void;
  onBackHome: () => void;
}

type ReviewFilter = 'all' | 'wrong' | 'skipped' | 'bookmarked';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${String(secs).padStart(2, '0')}s`;
}

export function QuizResultsView({
  test,
  attempt,
  language,
  bookmarkedQuestionIds,
  onToggleLanguage,
  onToggleBookmark,
  onRetake,
  onBackHome,
}: QuizResultsViewProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const filteredQuestions = useMemo(() => {
    return test.questions.filter((q) => {
      const picked = attempt.answers[q.id];
      if (filter === 'wrong') return picked !== undefined && picked !== q.correctIndex;
      if (filter === 'skipped') return picked === undefined;
      if (filter === 'bookmarked') return bookmarkedQuestionIds.includes(q.id);
      return true;
    });
  }, [test.questions, attempt.answers, filter, bookmarkedQuestionIds]);

  const filters: { id: ReviewFilter; label: string }[] = [
    { id: 'all', label: `All (${test.questions.length})` },
    { id: 'wrong', label: `Incorrect (${attempt.wrong})` },
    { id: 'skipped', label: `Skipped (${attempt.unattempted})` },
    {
      id: 'bookmarked',
      label: `Saved (${
        test.questions.filter((q) => bookmarkedQuestionIds.includes(q.id)).length
      })`,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface graph-paper-bg">
      <header className="sticky top-0 z-30 bg-surface-card border-b border-outline">
        <div className="max-w-md md:max-w-4xl mx-auto px-page-margin md:px-gutter-lg py-3 flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              aria-label="Back to Home Hub"
              className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-card text-on-surface border border-outline hover:border-outline-strong"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <div className="flex flex-col min-w-0">
              <span className="font-label text-label-md text-on-surface truncate">
                Scorecard &amp; Solutions
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant truncate">
                {test.shortTitle}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex items-center gap-1 rounded-full bg-surface-card border border-outline px-2.5 py-1.5 font-mono text-mono-sm text-on-surface hover:border-outline-strong whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              translate
            </span>
            <span>{language === 'en' ? 'EN → हिंदी' : 'हिंदी → EN'}</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-md md:max-w-4xl w-full mx-auto px-page-margin md:px-gutter-lg py-gutter-lg flex flex-col gap-gutter-lg pb-16">
        {/* Scorecard Summary */}
        <section className="rounded-md bg-surface-card border border-outline-strong p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-gutter-md border-b border-outline pb-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-secondary uppercase">
                {test.examLabel} · RESULT SUMMARY
              </span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                {attempt.score.toFixed(2)}{' '}
                <span className="font-mono text-headline-md text-on-surface-variant">
                  / {attempt.maxScore}
                </span>
              </h1>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={onRetake}
                className="rounded-full bg-surface text-primary border border-outline-strong px-gutter-md py-2.5 font-label text-label-md hover:bg-primary-container min-h-[42px] whitespace-nowrap"
              >
                Retake Test
              </button>
              <button
                type="button"
                onClick={onBackHome}
                className="rounded-full bg-primary text-on-primary px-gutter-md py-2.5 font-label text-label-md hover:opacity-90 min-h-[42px] whitespace-nowrap"
              >
                Home Hub
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                Accuracy
              </span>
              <span className="font-headline text-headline-md text-primary tabular-nums">
                {attempt.accuracy}%
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                Correct
              </span>
              <span className="font-headline text-headline-md text-success tabular-nums">
                {attempt.correct}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                Incorrect
              </span>
              <span className="font-headline text-headline-md text-error tabular-nums">
                {attempt.wrong}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                Time Taken
              </span>
              <span className="font-headline text-headline-md text-on-surface tabular-nums">
                {formatDuration(attempt.timeTakenSeconds)}
              </span>
            </div>
          </div>
        </section>

        {/* Solution Filter Tabs */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between flex-wrap gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-on-surface">
              Bilingual Solutions
            </h2>
            <div className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar">
              {filters.map((f) => {
                const isActive = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    className={`shrink-0 rounded-full px-3 py-1.5 font-label text-label-sm whitespace-nowrap transition-colors duration-100 ease-out ${
                      isActive
                        ? 'bg-primary text-on-primary border border-primary'
                        : 'bg-surface-card text-on-surface border border-outline hover:border-outline-strong'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="rounded-md bg-surface-card border border-outline p-gutter-lg text-center">
              <p className="font-body text-body-md text-on-surface-variant">
                No questions in this filter category.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              {filteredQuestions.map((q) => {
                const qNumber = test.questions.findIndex((item) => item.id === q.id) + 1;
                const picked = attempt.answers[q.id];
                const isCorrect = picked === q.correctIndex;
                const isSkipped = picked === undefined;
                const isBookmarked = bookmarkedQuestionIds.includes(q.id);
                const copy = q[language];

                return (
                  <article
                    key={q.id}
                    className="rounded-md bg-surface-card border border-outline p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md"
                  >
                    <header className="flex items-center justify-between gap-gutter-sm">
                      <div className="flex items-center gap-gutter-sm flex-wrap">
                        <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                          Q {String(qNumber).padStart(2, '0')}
                        </span>
                        <span className="font-mono text-mono-sm text-on-surface-variant">
                          · {q.tag}
                        </span>
                        <span
                          className={`font-label text-label-sm ${
                            isSkipped
                              ? 'text-on-surface-variant'
                              : isCorrect
                                ? 'text-success'
                                : 'text-error'
                          }`}
                        >
                          {isSkipped ? 'Skipped' : isCorrect ? 'Correct' : 'Incorrect'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(q.id)}
                        aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
                        className={`w-9 h-9 rounded-full border flex items-center justify-center ${
                          isBookmarked
                            ? 'bg-primary-container border-outline-strong text-primary'
                            : 'bg-surface border-outline text-on-surface-variant'
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined text-title-md ${
                            isBookmarked ? 'material-symbols-filled' : ''
                          }`}
                          aria-hidden="true"
                        >
                          bookmark
                        </span>
                      </button>
                    </header>

                    <div className="flex flex-col gap-gutter-xs">
                      <p className="font-body text-body-md text-on-surface">{copy.intro}</p>
                      {copy.statements && (
                        <ol className="pl-5 list-decimal font-body text-body-sm text-on-surface flex flex-col gap-1">
                          {copy.statements.map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ol>
                      )}
                      {copy.ask && (
                        <p className="font-title text-body-md text-on-surface">{copy.ask}</p>
                      )}
                    </div>

                    <div className="flex flex-col gap-gutter-xs text-body-sm">
                      <p className="font-body text-on-surface">
                        <span className="font-label text-success">Correct Answer: </span>
                        <span className="font-mono">{OPTION_LETTERS[q.correctIndex]}</span> —{' '}
                        {copy.options[q.correctIndex]}
                      </p>
                      {!isSkipped && !isCorrect && (
                        <p className="font-body text-on-surface">
                          <span className="font-label text-error">Your Answer: </span>
                          <span className="font-mono">{OPTION_LETTERS[picked]}</span> —{' '}
                          {copy.options[picked]}
                        </p>
                      )}
                    </div>

                    <div className="rounded-sm bg-surface-paper border border-outline p-gutter-md flex flex-col gap-1">
                      <span className="font-mono text-mono-sm text-secondary uppercase">
                        EXPLANATION
                      </span>
                      <p className="font-body text-body-sm text-on-surface leading-relaxed">
                        {copy.explanation}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
