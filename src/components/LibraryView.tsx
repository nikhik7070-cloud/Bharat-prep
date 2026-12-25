import { useState, useMemo } from 'react';
import type { ExamTrackId, ReferenceBook } from '../types/bharatprep';
import { EXAM_TRACKS } from '../data/mockTests';
import { BookCoverImage } from './BookCoverImage';

interface LibraryViewProps {
  books: ReferenceBook[];
  selectedBookId: string | null;
  onSelectBook: (bookId: string | null) => void;
  offlineBookIds: string[];
  completedChapterIds: string[];
  onToggleOfflineBook: (bookId: string) => void;
  onToggleChapterComplete: (chapterId: string) => void;
}

export function LibraryView({
  books,
  selectedBookId,
  onSelectBook,
  offlineBookIds,
  completedChapterIds,
  onToggleOfflineBook,
  onToggleChapterComplete,
}: LibraryViewProps) {
  const [track, setTrack] = useState<ExamTrackId>('all');
  const [query, setQuery] = useState('');
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);

  const activeBook = useMemo(
    () => books.find((b) => b.id === selectedBookId) ?? null,
    [books, selectedBookId]
  );

  const activeChapter = useMemo(() => {
    if (!activeBook) return null;
    if (activeChapterId) {
      const found = activeBook.chapters.find((c) => c.id === activeChapterId);
      if (found) return found;
    }
    return activeBook.chapters[0] ?? null;
  }, [activeBook, activeChapterId]);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((book) => {
      const matchesTrack = track === 'all' || book.tracks.includes(track);
      const matchesQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.examTag.toLowerCase().includes(q);
      return matchesTrack && matchesQuery;
    });
  }, [books, track, query]);

  if (activeBook && activeChapter) {
    const isOffline = offlineBookIds.includes(activeBook.id);
    const isChapterDone = completedChapterIds.includes(activeChapter.id);
    const doneCount = activeBook.chapters.filter((c) =>
      completedChapterIds.includes(c.id)
    ).length;

    return (
      <main className="flex-1 bg-surface-paper pb-24 md:pb-12">
        <div className="max-w-md md:max-w-5xl mx-auto px-page-margin md:px-gutter-lg py-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-sm border-b border-outline pb-gutter-md">
            <button
              type="button"
              onClick={() => {
                onSelectBook(null);
                setActiveChapterId(null);
              }}
              className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:underline min-h-[40px]"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
              <span>All Books</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleOfflineBook(activeBook.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-label text-label-sm border min-h-[38px] ${
                isOffline
                  ? 'bg-primary-container text-on-primary-container border-outline-strong'
                  : 'bg-surface-card text-on-surface border-outline hover:border-outline-strong'
              }`}
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                {isOffline ? 'offline_pin' : 'download'}
              </span>
              <span>{isOffline ? 'Saved Offline' : 'Save Offline'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
            {/* Book Summary + Chapter Index */}
            <aside className="md:col-span-4 flex flex-col gap-gutter-md">
              <div className="rounded-md bg-surface-card border border-outline p-gutter-md flex flex-col gap-gutter-sm">
                <BookCoverImage
                  src={activeBook.coverSrc}
                  alt={activeBook.coverAlt}
                  title={activeBook.title}
                  className="w-full h-52 object-cover rounded-sm border border-outline"
                />
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-mono-sm text-secondary uppercase">
                    {activeBook.examTag}
                  </span>
                  <h1 className="font-headline text-headline-md text-on-surface">
                    {activeBook.title}
                  </h1>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {activeBook.author} · {activeBook.edition}
                  </p>
                </div>
                <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                  {doneCount} / {activeBook.chapters.length} sample chapters read
                </p>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                  CHAPTER NOTES
                </span>
                {activeBook.chapters.map((ch) => {
                  const selected = ch.id === activeChapter.id;
                  const done = completedChapterIds.includes(ch.id);
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setActiveChapterId(ch.id)}
                      className={`w-full text-left rounded border p-3 flex items-center justify-between gap-2 transition-colors duration-100 ease-out ${
                        selected
                          ? 'bg-primary-container border-outline-strong text-on-primary-container'
                          : 'bg-surface-card border-outline text-on-surface hover:border-outline-strong'
                      }`}
                    >
                      <span className="font-body text-body-sm font-bold leading-snug">
                        {String(ch.number).padStart(2, '0')}. {ch.title}
                      </span>
                      {done && (
                        <span
                          className="material-symbols-outlined material-symbols-filled text-title-md text-success shrink-0"
                          aria-label="Completed"
                        >
                          check_circle
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Editorial Reading Desk */}
            <article className="md:col-span-8 rounded-md bg-surface-card border border-outline p-gutter-lg flex flex-col gap-gutter-lg">
              <header className="flex flex-col gap-gutter-xs border-b border-outline pb-gutter-md">
                <span className="font-mono text-mono-sm text-secondary uppercase tabular-nums">
                  CHAPTER {String(activeChapter.number).padStart(2, '0')} ·{' '}
                  {activeChapter.readMinutes} MIN READ
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                  {activeChapter.title}
                </h2>
              </header>

              <p className="font-body text-body-lg text-on-surface leading-relaxed">
                {activeChapter.summary}
              </p>

              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-title text-title-md text-on-surface">
                  High-Yield Takeaways
                </h3>
                <ul className="flex flex-col gap-gutter-sm pl-5 list-disc font-body text-body-md text-on-surface leading-relaxed">
                  {activeChapter.keyPoints.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>

              <footer className="pt-gutter-md border-t border-outline flex items-center justify-between gap-gutter-sm flex-wrap">
                <button
                  type="button"
                  onClick={() => onToggleChapterComplete(activeChapter.id)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full px-gutter-lg py-2.5 font-label text-label-md min-h-[44px] transition-colors duration-100 ease-out ${
                    isChapterDone
                      ? 'bg-primary-container text-on-primary-container border border-outline-strong'
                      : 'bg-primary text-on-primary hover:opacity-90'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {isChapterDone ? 'check_circle' : 'task_alt'}
                  </span>
                  <span>{isChapterDone ? 'Chapter Completed' : 'Mark Chapter Complete'}</span>
                </button>
              </footer>
            </article>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-surface-paper pb-24 md:pb-12">
      <div className="max-w-md md:max-w-5xl mx-auto px-page-margin md:px-gutter-lg py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg">
        <header className="flex flex-col gap-gutter-xs border-b border-outline pb-gutter-md">
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
            NCERT &amp; REFERENCE SHELF
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-headline-lg text-on-surface">
            Study Library
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-2xl">
            Curated textbooks with crisp chapter digests you can save offline and track as you read.
          </p>
        </header>

        <div className="flex flex-col md:flex-row md:items-center gap-gutter-md">
          <label className="relative flex items-center flex-1">
            <span
              className="material-symbols-outlined text-on-surface-variant text-title-md absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search books by title, author, or exam"
              aria-label="Search library books"
              className="w-full rounded-full bg-surface-card border border-outline pl-10 pr-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-outline-strong focus:ring-1 focus:ring-primary"
            />
          </label>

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
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter-md">
          {filteredBooks.map((book) => {
            const isOffline = offlineBookIds.includes(book.id);
            const completedCount = book.chapters.filter((ch) =>
              completedChapterIds.includes(ch.id)
            ).length;

            return (
              <article
                key={book.id}
                className="rounded-md bg-surface-card border border-outline p-gutter-sm flex flex-col justify-between gap-gutter-sm transition-colors duration-100 ease-out hover:border-outline-strong"
              >
                <button
                  type="button"
                  onClick={() => onSelectBook(book.id)}
                  className="text-left flex flex-col gap-gutter-sm w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                >
                  <BookCoverImage
                    src={book.coverSrc}
                    alt={book.coverAlt}
                    title={book.title}
                    className="w-full h-48 object-cover rounded-sm border border-outline"
                  />
                  <div className="flex flex-col gap-0.5 px-1">
                    <span className="font-mono text-mono-sm text-secondary uppercase">
                      {book.examTag}
                    </span>
                    <h2 className="font-title text-title-md text-on-surface">
                      {book.title}
                    </h2>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {book.author} · {book.edition}
                    </p>
                  </div>
                </button>

                <div className="px-1 pt-1 pb-1 flex items-center justify-between gap-2 border-t border-outline">
                  <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                    {completedCount}/{book.chapters.length} read
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleOfflineBook(book.id)}
                    className={`font-label text-label-sm hover:underline ${
                      isOffline ? 'text-success' : 'text-primary'
                    }`}
                  >
                    {isOffline ? 'Offline ✓' : 'Save Offline'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
