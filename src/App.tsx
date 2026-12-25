import { useState, useCallback, useMemo } from 'react';
import type { AppTab, ExamTrackId, TestAttempt } from './types/bharatprep';
import { MOCK_TESTS } from './data/mockTests';
import { REFERENCE_BOOKS } from './data/books';
import { useStudyStore } from './hooks/useStudyStore';
import { TopHeader } from './components/TopHeader';
import { BottomTabBar } from './components/BottomTabBar';
import { HomeHubView } from './components/HomeHubView';
import { MockTestsView } from './components/MockTestsView';
import { LibraryView } from './components/LibraryView';
import { ProfileView } from './components/ProfileView';
import { LiveQuizView } from './components/LiveQuizView';
import { QuizResultsView } from './components/QuizResultsView';

type ActiveRoute =
  | { view: 'tabs' }
  | { view: 'quiz'; testId: string }
  | { view: 'results'; attempt: TestAttempt };

export default function App() {
  const {
    state,
    toggleLanguage,
    toggleBookmark,
    toggleOfflineBook,
    toggleChapterComplete,
    saveSession,
    clearSession,
    recordAttempt,
    resetProgress,
  } = useStudyStore();

  const [activeTab, setActiveTab] = useState<AppTab>('explore');
  const [selectedTrack, setSelectedTrack] = useState<ExamTrackId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [route, setRoute] = useState<ActiveRoute>({ view: 'tabs' });

  const handleSelectTab = useCallback((tab: AppTab) => {
    setActiveTab(tab);
    setRoute({ view: 'tabs' });
    if (tab !== 'library') {
      setSelectedBookId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStartTest = useCallback((testId: string) => {
    setRoute({ view: 'quiz', testId });
    window.scrollTo({ top: 0 });
  }, []);

  const handleRetakeTest = useCallback(
    (testId: string) => {
      clearSession(testId);
      setRoute({ view: 'quiz', testId });
      window.scrollTo({ top: 0 });
    },
    [clearSession]
  );

  const handleSubmitAttempt = useCallback(
    (attempt: TestAttempt) => {
      recordAttempt(attempt);
      setRoute({ view: 'results', attempt });
      window.scrollTo({ top: 0 });
    },
    [recordAttempt]
  );

  const handleOpenBook = useCallback((bookId: string) => {
    setSelectedBookId(bookId);
    setActiveTab('library');
    setRoute({ view: 'tabs' });
    window.scrollTo({ top: 0 });
  }, []);

  const handleViewAttempt = useCallback((attempt: TestAttempt) => {
    setRoute({ view: 'results', attempt });
    window.scrollTo({ top: 0 });
  }, []);

  const activeQuizTest = useMemo(() => {
    if (route.view !== 'quiz') return null;
    return MOCK_TESTS.find((t) => t.id === route.testId) ?? null;
  }, [route]);

  const activeResultTest = useMemo(() => {
    if (route.view !== 'results') return null;
    return MOCK_TESTS.find((t) => t.id === route.attempt.testId) ?? null;
  }, [route]);

  if (route.view === 'quiz' && activeQuizTest) {
    return (
      <LiveQuizView
        key={activeQuizTest.id}
        test={activeQuizTest}
        initialSession={state.activeSessions[activeQuizTest.id]}
        language={state.language}
        bookmarkedQuestionIds={state.bookmarkedQuestionIds}
        onToggleLanguage={toggleLanguage}
        onToggleBookmark={toggleBookmark}
        onSaveSession={saveSession}
        onSubmitAttempt={handleSubmitAttempt}
        onExit={() => setRoute({ view: 'tabs' })}
      />
    );
  }

  if (route.view === 'results' && activeResultTest) {
    return (
      <QuizResultsView
        test={activeResultTest}
        attempt={route.attempt}
        language={state.language}
        bookmarkedQuestionIds={state.bookmarkedQuestionIds}
        onToggleLanguage={toggleLanguage}
        onToggleBookmark={toggleBookmark}
        onRetake={() => handleRetakeTest(activeResultTest.id)}
        onBackHome={() => {
          setActiveTab('explore');
          setRoute({ view: 'tabs' });
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface graph-paper-bg relative">
      <TopHeader
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        streakDays={state.streakDays}
      />

      {activeTab === 'explore' && (
        <HomeHubView
          selectedTrack={selectedTrack}
          onSelectTrack={setSelectedTrack}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          mockTests={MOCK_TESTS}
          books={REFERENCE_BOOKS}
          activeSessions={state.activeSessions}
          attempts={state.attempts}
          offlineBookIds={state.offlineBookIds}
          onStartTest={handleStartTest}
          onOpenBook={handleOpenBook}
          onViewAllBooks={() => handleSelectTab('library')}
        />
      )}

      {activeTab === 'mocks' && (
        <MockTestsView
          mockTests={MOCK_TESTS}
          activeSessions={state.activeSessions}
          attempts={state.attempts}
          onStartTest={handleStartTest}
          onViewAttempt={handleViewAttempt}
        />
      )}

      {activeTab === 'library' && (
        <LibraryView
          books={REFERENCE_BOOKS}
          selectedBookId={selectedBookId}
          onSelectBook={setSelectedBookId}
          offlineBookIds={state.offlineBookIds}
          completedChapterIds={state.completedChapterIds}
          onToggleOfflineBook={toggleOfflineBook}
          onToggleChapterComplete={toggleChapterComplete}
        />
      )}

      {activeTab === 'profile' && (
        <ProfileView
          state={state}
          onToggleLanguage={toggleLanguage}
          onToggleBookmark={toggleBookmark}
          onViewAttempt={handleViewAttempt}
          onResetProgress={resetProgress}
        />
      )}

      <BottomTabBar activeTab={activeTab} onSelectTab={handleSelectTab} />
    </div>
  );
}
