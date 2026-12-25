import { useMemo } from 'react';
import type {
  ExamTrackId,
  MockTest,
  ReferenceBook,
  ActiveQuizSession,
  TestAttempt,
} from '../types/bharatprep';
import { EXAM_TRACKS } from '../data/mockTests';
import { BookCoverImage } from './BookCoverImage';

interface HomeHubViewProps {
  selectedTrack: ExamTrackId;
  onSelectTrack: (track: ExamTrackId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  mockTests: MockTest[];
  books: ReferenceBook[];
  activeSessions: Record<string, ActiveQuizSession>;
  attempts: TestAttempt[];
  offlineBookIds: string[];
  onStartTest: (testId: string) => void;
  onOpenBook: (bookId: string) => void;
  onViewAllBooks: () => void;
}

function getWeekdayLabel(): string {
  return new Date()
    .toLocaleDateString('en-IN', { weekday: 'long' })
    .toUpperCase();
}

export function HomeHubView({
  selectedTrack,
  onSelectTrack,
  searchQuery,
  onSearchChange,
  mockTests,
  books,
  activeSessions,
  attempts,
  offlineBookIds,
  onStartTest,
  onOpenBook,
  onViewAllBooks,
}: HomeHubViewProps) {
  const featuredTest = useMemo(
    () => mockTests.find((t) => t.featured) ?? mockTests[0],
    [mockTests]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesTrack =
        selectedTrack === 'all' || book.tracks.includes(selectedTrack);
      const matchesQuery =
        !normalizedQuery ||
        book.title.toLowerCase().includes(normalizedQuery) ||
        book.author.toLowerCase().includes(normalizedQuery) ||
        book.examTag.toLowerCase().includes(normalizedQuery);
      return matchesTrack && matchesQuery;
    });
  }, [books, selectedTrack, normalizedQuery]);

  const filteredMocks = useMemo(() => {
    return mockTests
      .filter((t) => !t.featured)
      .filter((test) => {
        const matchesTrack = selectedTrack === 'all' || test.exam === selectedTrack;
        const matchesQuery =
          !normalizedQuery ||
          test.title.toLowerCase().includes(normalizedQuery) ||
          test.examLabel.toLowerCase().includes(normalizedQuery) ||
          test.summary.toLowerCase().includes(normalizedQuery);
        return matchesTrack && matchesQuery;
      });
  }, [mockTests, selectedTrack, normalizedQuery]);

  const bestScoreByTest = useMemo(() => {
    const map: Record<string, TestAttempt> = {};
    for (const attempt of attempts) {
      const existing = map[attempt.testId];
      if (!existing || attempt.score > existing.score) {
        map[attempt.testId] = attempt;
      }
    }
    return map;
  }, [attempts]);

  const featuredSession = featuredTest ? activeSessions[featuredTest.id] : undefined;
  const featuredBest = featuredTest ? bestScoreByTest[featuredTest.id] : undefined;

  return (
    <main className="flex-1 flex flex-col pb-24 md:pb-12">
      {/* Upper Graph-Paper Band: Hero + Search + Filters + Featured Live Mock */}
      <div className="border-b border-outline">
        <div className="max-w-md md:max-w-5xl mx-auto md:px-gutter-lg md:py-gutter-xl md:grid md:grid-cols-12 md:gap-gutter-xl md:items-stretch">
          {/* Hero & Search Band */}
          <section className="px-page-margin md:px-0 pt-gutter-lg md:pt-0 pb-gutter-md md:pb-0 flex flex-col justify-between gap-gutter-md border-b border-outline md:border-b-0 md:col-span-7">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                {getWeekdayLabel()} · STUDY DESK
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Master every{' '}
                <span className="relative inline-block whitespace-nowrap">
                  <span className="relative z-10">All-India</span>
                  <svg
                    className="absolute -bottom-1 left-0 w-full h-2.5 text-secondary pointer-events-none"
                    viewBox="0 0 120 12"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 8.5C32 3.5 88 2.5 118 7.5"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{' '}
                exam, one session at a time.
              </h1>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {/* Search-first bar */}
              <label className="relative flex items-center w-full">
                <span
                  className="material-symbols-outlined text-on-surface-variant text-title-md absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search UPSC, SSC, JEE, NEET, or NCERT books"
                  aria-label="Search exams, quizzes, and books"
                  className="w-full rounded-full bg-surface-card border border-outline pl-10 pr-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-outline-strong focus:ring-1 focus:ring-primary"
                />
              </label>

              {/* Exam Track Filter Chips */}
              <div
                className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar py-0.5 md:flex-wrap"
                role="tablist"
                aria-label="Exam tracks"
              >
                {EXAM_TRACKS.map((track) => {
                  const isActive = selectedTrack === track.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onSelectTrack(track.id)}
                      className={`shrink-0 inline-flex items-center justify-center rounded-full px-gutter-md py-1.5 font-label text-label-md transition-colors duration-100 ease-out whitespace-nowrap min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        isActive
                          ? 'bg-primary text-on-primary border border-primary'
                          : 'bg-surface-card text-on-surface border border-outline hover:border-outline-strong'
                      }`}
                    >
                      {track.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Today's Live All-India Mock Banner */}
          {featuredTest && (
            <section className="px-page-margin md:px-0 py-gutter-lg md:py-0 md:col-span-5 flex">
              <article className="w-full rounded-md bg-surface-card border border-outline-strong p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <header className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-secondary uppercase">
                      ALL-INDIA LIVE MOCK
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                      {featuredTest.bilingualLabel}
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    {featuredTest.title}
                  </h2>
                  <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                    {featuredTest.metaLine}
                  </p>
                </header>

                <div className="flex flex-col gap-gutter-xs">
                  <p className="font-body text-body-md text-on-surface text-pretty">
                    {featuredTest.summary}
                  </p>
                  {featuredBest && !featuredSession && (
                    <p className="font-mono text-mono-sm text-success tabular-nums">
                      Best score: {featuredBest.score.toFixed(2)} / {featuredBest.maxScore} ({featuredBest.accuracy}%)
                    </p>
                  )}
                  {featuredSession && (
                    <p className="font-mono text-mono-sm text-secondary tabular-nums">
                      In progress · {Object.keys(featuredSession.answers).length} of{' '}
                      {featuredTest.questions.length} answered
                    </p>
                  )}
                </div>

                <footer>
                  <button
                    type="button"
                    onClick={() => onStartTest(featuredTest.id)}
                    className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-lg py-3 font-label text-label-lg transition-opacity duration-100 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 min-h-[44px]"
                  >
                    <span>{featuredSession ? 'Resume Daily Quiz' : 'Start Daily Quiz'}</span>
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>
            </section>
          )}
        </div>
      </div>

      {/* Warm Paper Lower Band: Books & Exam Mock Tests */}
      <div className="bg-surface-paper flex-1 flex flex-col">
        <div className="max-w-md md:max-w-5xl mx-auto w-full flex flex-col">
          {/* Categorized NCERT & Reference Books Shelf */}
          <section className="py-gutter-lg md:px-gutter-lg border-b border-outline flex flex-col gap-gutter-md">
            <div className="px-page-margin md:px-0 flex items-baseline justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-on-surface">
                NCERT &amp; Books
              </h2>
              <button
                type="button"
                onClick={onViewAllBooks}
                className="shrink-0 font-label text-label-md text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
              >
                All {books.length} Books
              </button>
            </div>

            {filteredBooks.length === 0 ? (
              <div className="px-page-margin md:px-0 py-gutter-md">
                <p className="font-body text-body-md text-on-surface-variant">
                  No books match your current search or exam filter.
                </p>
              </div>
            ) : (
              <div className="flex items-stretch gap-gutter-md overflow-x-auto no-scrollbar px-page-margin md:px-0 md:grid md:grid-cols-3 md:overflow-visible">
                {filteredBooks.slice(0, 3).map((book) => {
                  const isOffline = offlineBookIds.includes(book.id);
                  return (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => onOpenBook(book.id)}
                      className="shrink-0 w-48 md:w-auto text-left rounded-md bg-surface-card border border-outline p-gutter-sm flex flex-col gap-gutter-sm transition-colors duration-100 ease-out hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <BookCoverImage
                        src={book.coverSrc}
                        alt={book.coverAlt}
                        title={book.title}
                        className="w-full h-36 md:h-48 object-cover rounded-sm border border-outline"
                      />
                      <div className="flex flex-col gap-gutter-xs flex-1 justify-between w-full">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-mono text-mono-sm text-secondary uppercase">
                            {book.examTag}
                          </span>
                          <h3 className="font-title text-title-md text-on-surface leading-snug">
                            {book.title}
                          </h3>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {book.author} · {book.edition}
                          </p>
                        </div>
                        <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                          {isOffline ? `${book.totalChapters} Ch. · Offline` : book.statusMeta}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Mock Tests & PYQ Bank */}
          <section className="px-page-margin md:px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-baseline justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-on-surface">
                Exam Mock Tests &amp; PYQs
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                {filteredMocks.length} READY
              </span>
            </div>

            {filteredMocks.length === 0 ? (
              <div className="rounded bg-surface-card border border-outline p-gutter-md flex flex-col gap-gutter-xs">
                <p className="font-body text-body-md text-on-surface-variant">
                  No mock tests match your current search or exam track.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onSelectTrack('all');
                    onSearchChange('');
                  }}
                  className="self-start font-label text-label-md text-primary hover:underline"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="flex flex-col md:grid md:grid-cols-2 gap-gutter-sm md:gap-gutter-md">
                {filteredMocks.map((test) => {
                  const session = activeSessions[test.id];
                  const best = bestScoreByTest[test.id];
                  return (
                    <button
                      key={test.id}
                      type="button"
                      onClick={() => onStartTest(test.id)}
                      className="w-full text-left rounded bg-surface-card border border-outline p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-100 ease-out hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <header className="flex items-center justify-between gap-gutter-sm w-full">
                        <h3 className="font-title text-title-md text-on-surface">
                          {test.title}
                        </h3>
                        <span
                          className="material-symbols-outlined text-on-surface-variant text-title-md shrink-0"
                          aria-hidden="true"
                        >
                          arrow_forward
                        </span>
                      </header>
                      <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        {test.metaLine}
                        {session
                          ? ` · Resume (${Object.keys(session.answers).length}/${test.questions.length})`
                          : best
                            ? ` · Best ${best.score.toFixed(1)}/${best.maxScore}`
                            : ''}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
