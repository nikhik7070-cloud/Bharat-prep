import { useState, useEffect, useCallback, useMemo } from 'react';
import type {
  MockTest,
  ActiveQuizSession,
  Language,
  TestAttempt,
} from '../types/bharatprep';

interface LiveQuizViewProps {
  test: MockTest;
  initialSession?: ActiveQuizSession;
  language: Language;
  bookmarkedQuestionIds: string[];
  onToggleLanguage: () => void;
  onToggleBookmark: (questionId: string) => void;
  onSaveSession: (session: ActiveQuizSession) => void;
  onSubmitAttempt: (attempt: TestAttempt) => void;
  onExit: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':');
}

export function LiveQuizView({
  test,
  initialSession,
  language,
  bookmarkedQuestionIds,
  onToggleLanguage,
  onToggleBookmark,
  onSaveSession,
  onSubmitAttempt,
  onExit,
}: LiveQuizViewProps) {
  const totalSecondsInitial = test.durationMinutes * 60;
  const [currentIndex, setCurrentIndex] = useState(
    initialSession?.currentIndex ?? 0
  );
  const [answers, setAnswers] = useState<Record<string, 0 | 1 | 2 | 3>>(
    initialSession?.answers ?? {}
  );
  const [markedIds, setMarkedIds] = useState<string[]>(
    initialSession?.markedIds ?? []
  );
  const [remainingSeconds, setRemainingSeconds] = useState(
    initialSession?.remainingSeconds ?? totalSecondsInitial
  );
  const [startedAt] = useState(initialSession?.startedAt ?? Date.now());
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const currentQuestion = test.questions[currentIndex];
  const copy = currentQuestion[language];
  const selectedOption = answers[currentQuestion.id];
  const isMarked = markedIds.includes(currentQuestion.id);
  const isBookmarked = bookmarkedQuestionIds.includes(currentQuestion.id);
  const isLastQuestion = currentIndex === test.questions.length - 1;

  const finalizeSubmit = useCallback(
    (currentAnswers: Record<string, 0 | 1 | 2 | 3>, secsLeft: number) => {
      if (submitted) return;
      setSubmitted(true);
      let correct = 0;
      let wrong = 0;
      let unattempted = 0;

      for (const q of test.questions) {
        const picked = currentAnswers[q.id];
        if (picked === undefined) {
          unattempted += 1;
        } else if (picked === q.correctIndex) {
          correct += 1;
        } else {
          wrong += 1;
        }
      }

      const rawScore = correct * test.marksCorrect - wrong * test.marksWrong;
      const maxScore = Number((test.questions.length * test.marksCorrect).toFixed(2));
      const answeredCount = correct + wrong;
      const accuracy =
        answeredCount === 0 ? 0 : Math.round((correct / answeredCount) * 100);
      const timeTakenSeconds = Math.max(1, totalSecondsInitial - secsLeft);

      const attempt: TestAttempt = {
        id: `${test.id}-${Date.now()}`,
        testId: test.id,
        testTitle: test.title,
        examLabel: test.examLabel,
        completedAt: Date.now(),
        score: Number(rawScore.toFixed(2)),
        maxScore,
        correct,
        wrong,
        unattempted,
        accuracy,
        timeTakenSeconds,
        answers: { ...currentAnswers },
      };

      onSubmitAttempt(attempt);
    },
    [onSubmitAttempt, submitted, test, totalSecondsInitial]
  );

  // Ticking timer
  useEffect(() => {
    if (submitted) return;
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [submitted]);

  // Auto-submit when timer expires
  useEffect(() => {
    if (remainingSeconds === 0 && !submitted) {
      finalizeSubmit(answers, 0);
    }
  }, [remainingSeconds, submitted, answers, finalizeSubmit]);

  // Persist session changes
  useEffect(() => {
    if (submitted) return;
    onSaveSession({
      testId: test.id,
      currentIndex,
      answers,
      markedIds,
      remainingSeconds,
      startedAt,
    });
  }, [currentIndex, answers, markedIds, remainingSeconds, startedAt, submitted, onSaveSession, test.id]);

  const handleSelectOption = useCallback(
    (optionIndex: 0 | 1 | 2 | 3) => {
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
    },
    [currentQuestion.id]
  );

  const handleClearSelection = useCallback(() => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
  }, [currentQuestion.id]);

  const handleToggleMark = useCallback(() => {
    setMarkedIds((prev) =>
      prev.includes(currentQuestion.id)
        ? prev.filter((id) => id !== currentQuestion.id)
        : [...prev, currentQuestion.id]
    );
  }, [currentQuestion.id]);

  const handleNext = useCallback(() => {
    if (isLastQuestion) {
      setConfirmSubmitOpen(true);
    } else {
      setCurrentIndex((prev) => Math.min(test.questions.length - 1, prev + 1));
    }
  }, [isLastQuestion, test.questions.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (confirmSubmitOpen) {
        if (e.key === 'Escape') setConfirmSubmitOpen(false);
        return;
      }
      if (paletteOpen && e.key === 'Escape') {
        setPaletteOpen(false);
        return;
      }
      const key = e.key.toLowerCase();
      if (key === 'a') handleSelectOption(0);
      else if (key === 'b') handleSelectOption(1);
      else if (key === 'c') handleSelectOption(2);
      else if (key === 'd') handleSelectOption(3);
      else if (key === 'arrowright') handleNext();
      else if (key === 'arrowleft') handlePrev();
      else if (key === 'm') handleToggleMark();
      else if (key === 'l') onToggleLanguage();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    confirmSubmitOpen,
    paletteOpen,
    handleSelectOption,
    handleNext,
    handlePrev,
    handleToggleMark,
    onToggleLanguage,
  ]);

  const stats = useMemo(() => {
    const answeredCount = test.questions.filter((q) => answers[q.id] !== undefined).length;
    const markedCount = markedIds.length;
    const unvisitedCount = test.questions.length - answeredCount;
    return { answeredCount, markedCount, unvisitedCount };
  }, [test.questions, answers, markedIds]);

  const progressPct = ((currentIndex + 1) / test.questions.length) * 100;
  const isLowTime = remainingSeconds <= 120;

  const renderPaletteContent = (onClose?: () => void) => (
    <div className="flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between border-b border-outline pb-gutter-sm">
        <h2 className="font-headline text-headline-md text-on-surface">
          Question Palette
        </h2>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close question palette"
            className="w-9 h-9 rounded-full border border-outline flex items-center justify-center text-on-surface hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-gutter-md gap-y-2 font-body text-body-sm text-on-surface-variant">
        <span className="inline-flex items-center gap-1.5 tabular-nums">
          <span className="w-3 h-3 rounded-sm bg-primary inline-block" aria-hidden="true" />
          Answered ({stats.answeredCount})
        </span>
        <span className="inline-flex items-center gap-1.5 tabular-nums">
          <span className="w-3 h-3 rounded-sm bg-secondary inline-block" aria-hidden="true" />
          Marked ({stats.markedCount})
        </span>
        <span className="inline-flex items-center gap-1.5 tabular-nums">
          <span
            className="w-3 h-3 rounded-sm bg-surface border border-outline inline-block"
            aria-hidden="true"
          />
          Unanswered ({stats.unvisitedCount})
        </span>
      </div>

      <div className="grid grid-cols-5 gap-gutter-sm">
        {test.questions.map((q, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = answers[q.id] !== undefined;
          const isQMarked = markedIds.includes(q.id);
          let cls =
            'bg-surface border border-outline text-on-surface hover:border-outline-strong';
          if (isCurrent) {
            cls =
              'bg-primary-container text-on-primary-container border-2 border-outline-strong';
          } else if (isQMarked) {
            cls = 'bg-secondary text-on-secondary border border-secondary';
          } else if (isAnswered) {
            cls = 'bg-primary text-on-primary border border-primary';
          }
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                setCurrentIndex(idx);
                onClose?.();
              }}
              aria-label={`Go to question ${idx + 1}`}
              aria-current={isCurrent ? 'step' : undefined}
              className={`h-11 rounded font-mono text-mono-sm tabular-nums transition-colors duration-100 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${cls}`}
            >
              {String(idx + 1).padStart(2, '0')}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => {
          onClose?.();
          setConfirmSubmitOpen(true);
        }}
        className="w-full inline-flex items-center justify-center gap-gutter-xs rounded-full bg-primary text-on-primary px-gutter-lg py-3 font-label text-label-md transition-opacity duration-100 ease-out hover:opacity-90 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span>Submit Test</span>
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          check_circle
        </span>
      </button>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface graph-paper-bg relative">
      {/* Focused Distraction-Free Contextual Header */}
      <header className="sticky top-0 z-30 bg-surface-card border-b border-outline">
        <div className="max-w-md lg:max-w-5xl mx-auto px-page-margin lg:px-gutter-lg py-2.5 flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              onClick={onExit}
              aria-label="Exit quiz to Home Hub"
              className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-card text-on-surface border border-outline transition-colors duration-100 ease-out hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <div className="flex flex-col min-w-0">
              <span className="font-label text-label-md text-on-surface truncate">
                {test.shortTitle}
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant truncate">
                {test.examLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <span
              className={`font-mono text-mono-md px-2.5 py-1.5 rounded-full tabular-nums ${
                isLowTime
                  ? 'bg-error text-on-error'
                  : 'text-on-secondary-container bg-secondary-container'
              }`}
            >
              {formatTimer(remainingSeconds)}
            </span>
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open question palette"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-card text-on-surface border border-outline transition-colors duration-100 ease-out hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                grid_view
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Progress & Bilingual Controls Strip */}
      <div className="bg-surface-paper border-b border-outline">
        <div className="max-w-md lg:max-w-5xl mx-auto px-page-margin lg:px-gutter-lg py-2.5 flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="font-mono text-mono-sm text-on-surface tabular-nums">
              Q {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(test.questions.length).padStart(2, '0')}
            </span>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              +{test.marksCorrect.toFixed(1)} / -{test.marksWrong}
            </span>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={onToggleLanguage}
              className="inline-flex items-center gap-1 rounded-full bg-surface-card border border-outline px-2.5 py-1.5 font-mono text-mono-sm text-on-surface transition-colors duration-100 ease-out hover:border-outline-strong whitespace-nowrap min-h-[34px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                translate
              </span>
              <span>{language === 'en' ? 'EN → हिंदी' : 'हिंदी → EN'}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleBookmark(currentQuestion.id)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
              aria-pressed={isBookmarked}
              className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors duration-100 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isBookmarked
                  ? 'bg-primary-container border-outline-strong text-primary'
                  : 'bg-surface-card border-outline text-on-surface-variant hover:text-primary'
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
          </div>
        </div>
      </div>

      {/* Thin Progress Track */}
      <div className="w-full h-1 bg-outline">
        <div
          className="h-1 bg-primary transition-all duration-200 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Main Question & Options Area (+ Desktop Side Palette) */}
      <div className="flex-1 max-w-md lg:max-w-5xl w-full mx-auto lg:grid lg:grid-cols-12 lg:gap-gutter-xl lg:px-gutter-lg lg:py-gutter-xl">
        <main className="lg:col-span-8 px-page-margin lg:px-0 py-gutter-lg lg:py-0 pb-28 lg:pb-12 flex flex-col gap-gutter-lg">
          {/* Question Stem */}
          <section className="flex flex-col gap-gutter-md lg:bg-surface-card lg:border lg:border-outline lg:rounded-md lg:p-gutter-lg">
            <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
              <span className="font-mono text-mono-sm text-on-secondary-container bg-secondary-container px-2 py-0.5 rounded-sm uppercase">
                {currentQuestion.tag}
              </span>
              {isMarked && (
                <span className="rounded-full bg-secondary-container text-on-secondary-container px-2.5 py-0.5 font-label text-label-sm">
                  Marked for Review
                </span>
              )}
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <p className="font-body text-body-lg text-on-surface text-pretty">
                {copy.intro}
              </p>
              {copy.statements && copy.statements.length > 0 && (
                <ol className="flex flex-col gap-gutter-xs pl-5 list-decimal font-body text-body-md text-on-surface">
                  {copy.statements.map((stmt, sIdx) => (
                    <li key={sIdx} className="text-pretty">
                      {stmt}
                    </li>
                  ))}
                </ol>
              )}
              {copy.ask && (
                <p className="font-title text-title-md text-on-surface">{copy.ask}</p>
              )}
            </div>
          </section>

          {/* Answer Options (A / B / C / D) */}
          <section aria-label="Answer options" className="flex flex-col gap-gutter-sm">
            {copy.options.map((optionText, idx) => {
              const optionIdx = idx as 0 | 1 | 2 | 3;
              const isSelected = selectedOption === optionIdx;
              return (
                <button
                  key={optionIdx}
                  type="button"
                  onClick={() => handleSelectOption(optionIdx)}
                  aria-pressed={isSelected}
                  className={`w-full text-left rounded border p-gutter-md flex items-center gap-gutter-md transition-colors duration-100 ease-out min-h-[56px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'bg-primary-container border-outline-strong'
                      : 'bg-surface-card border-outline hover:border-outline-strong'
                  }`}
                >
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center font-mono text-mono-md ${
                      isSelected
                        ? 'bg-primary text-on-primary border-outline-strong'
                        : 'bg-surface text-on-surface border-outline'
                    }`}
                  >
                    {OPTION_LETTERS[optionIdx]}
                  </span>
                  <span className="font-body text-body-md text-on-surface text-pretty">
                    {optionText}
                  </span>
                </button>
              );
            })}
          </section>

          {/* Clear Response Utility */}
          <div className="flex items-center justify-between gap-gutter-sm">
            <button
              type="button"
              onClick={handleClearSelection}
              disabled={selectedOption === undefined}
              className="font-label text-label-md text-on-surface-variant hover:text-on-surface disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              Clear selection
            </button>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              Avg time: {currentQuestion.avgTimeSec}s
            </span>
          </div>

          {/* Desktop Action Row */}
          <div className="hidden lg:flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-outline">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="inline-flex items-center justify-center gap-1 rounded-full bg-surface-card text-on-surface border border-outline px-gutter-lg py-2.5 font-label text-label-md transition-colors duration-100 ease-out hover:border-outline-strong disabled:opacity-40 disabled:cursor-not-allowed min-h-[44px]"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_left
              </span>
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={handleToggleMark}
                className={`inline-flex items-center justify-center rounded-full border px-gutter-lg py-2.5 font-label text-label-md transition-colors duration-100 ease-out min-h-[44px] ${
                  isMarked
                    ? 'bg-secondary-container text-on-secondary-container border-secondary'
                    : 'bg-surface-card text-primary border-outline-strong hover:bg-primary-container'
                }`}
              >
                {isMarked ? 'Unmark Review' : 'Mark for Review'}
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center justify-center gap-1 rounded-full bg-primary text-on-primary px-gutter-lg py-2.5 font-label text-label-md transition-opacity duration-100 ease-out hover:opacity-90 min-h-[44px]"
              >
                <span>{isLastQuestion ? 'Submit Test' : 'Save & Next'}</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </main>

        {/* Desktop Sticky Question Palette */}
        <aside className="hidden lg:block lg:col-span-4">
          <div className="sticky top-28 rounded-md bg-surface-card border border-outline p-gutter-lg">
            {renderPaletteContent()}
          </div>
        </aside>
      </div>

      {/* Fixed Mobile Bottom Quiz Action Dock */}
      <footer className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-card border-t border-outline">
        <div className="max-w-md mx-auto px-page-margin py-2.5 flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            aria-label="Previous question"
            className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-on-surface border border-outline transition-colors duration-100 ease-out hover:border-outline-strong disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              chevron_left
            </span>
          </button>

          <button
            type="button"
            onClick={handleToggleMark}
            className={`flex-1 inline-flex items-center justify-center rounded-full border px-gutter-sm py-2.5 font-label text-label-md transition-colors duration-100 ease-out whitespace-nowrap min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              isMarked
                ? 'bg-secondary-container text-on-secondary-container border-secondary'
                : 'bg-surface-card text-primary border-outline-strong hover:bg-primary-container'
            }`}
          >
            {isMarked ? 'Marked' : 'Mark for Review'}
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-primary text-on-primary px-gutter-sm py-2.5 font-label text-label-md transition-opacity duration-100 ease-out hover:opacity-90 whitespace-nowrap min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>{isLastQuestion ? 'Submit' : 'Save & Next'}</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>
      </footer>

      {/* Mobile Question Palette Drawer */}
      {paletteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Question Palette"
          className="lg:hidden fixed inset-0 z-40 bg-on-surface/40 flex flex-col justify-end"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPaletteOpen(false);
          }}
        >
          <div className="max-w-md w-full mx-auto bg-surface-card border-t border-outline rounded-t-lg p-gutter-lg max-h-[82vh] overflow-y-auto">
            {renderPaletteContent(() => setPaletteOpen(false))}
          </div>
        </div>
      )}

      {/* Confirm Submit Dialog */}
      {confirmSubmitOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm test submission"
          className="fixed inset-0 z-50 bg-on-surface/45 flex items-center justify-center p-page-margin"
          onClick={(e) => {
            if (e.target === e.currentTarget) setConfirmSubmitOpen(false);
          }}
        >
          <div className="max-w-sm w-full bg-surface-card border border-outline-strong rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-on-surface">
                Submit Mock Test?
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                You have answered{' '}
                <strong className="text-on-surface tabular-nums">
                  {stats.answeredCount}
                </strong>{' '}
                of{' '}
                <strong className="text-on-surface tabular-nums">
                  {test.questions.length}
                </strong>{' '}
                questions
                {stats.unvisitedCount > 0
                  ? ` (${stats.unvisitedCount} unanswered).`
                  : '.'}
              </p>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="flex-1 rounded-full bg-surface text-on-surface border border-outline py-2.5 px-gutter-md font-label text-label-md hover:border-outline-strong min-h-[44px]"
              >
                Keep Solving
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmSubmitOpen(false);
                  finalizeSubmit(answers, remainingSeconds);
                }}
                className="flex-1 rounded-full bg-primary text-on-primary py-2.5 px-gutter-md font-label text-label-md hover:opacity-90 min-h-[44px]"
              >
                Submit Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
