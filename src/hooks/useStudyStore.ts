import { useState, useEffect, useCallback } from 'react';
import type {
  StudyState,
  ActiveQuizSession,
  TestAttempt,
  Language,
} from '../types/bharatprep';

const STORAGE_KEY = 'bharatprep_study_state_v1';

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

const DEFAULT_STATE: StudyState = {
  streakDays: 14,
  lastActiveDate: getTodayIso(),
  language: 'en',
  bookmarkedQuestionIds: ['dp-1'],
  offlineBookIds: ['indian-polity'],
  completedChapterIds: ['pol-1'],
  activeSessions: {},
  attempts: [],
  weeklyActivity: [42, 65, 50, 80, 35, 90, 55],
};

function loadInitialState(): StudyState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      activeSessions: parsed.activeSessions ?? {},
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      bookmarkedQuestionIds: Array.isArray(parsed.bookmarkedQuestionIds)
        ? parsed.bookmarkedQuestionIds
        : [],
      offlineBookIds: Array.isArray(parsed.offlineBookIds)
        ? parsed.offlineBookIds
        : [],
      completedChapterIds: Array.isArray(parsed.completedChapterIds)
        ? parsed.completedChapterIds
        : [],
      weeklyActivity: Array.isArray(parsed.weeklyActivity)
        ? parsed.weeklyActivity
        : DEFAULT_STATE.weeklyActivity,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useStudyStore() {
  const [state, setState] = useState<StudyState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const setLanguage = useCallback((language: Language) => {
    setState((prev) => ({ ...prev, language }));
  }, []);

  const toggleLanguage = useCallback(() => {
    setState((prev) => ({
      ...prev,
      language: prev.language === 'en' ? 'hi' : 'en',
    }));
  }, []);

  const toggleBookmark = useCallback((questionId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedQuestionIds.includes(questionId);
      const next = exists
        ? prev.bookmarkedQuestionIds.filter((id) => id !== questionId)
        : [...prev.bookmarkedQuestionIds, questionId];
      return { ...prev, bookmarkedQuestionIds: next };
    });
  }, []);

  const toggleOfflineBook = useCallback((bookId: string) => {
    setState((prev) => {
      const exists = prev.offlineBookIds.includes(bookId);
      const next = exists
        ? prev.offlineBookIds.filter((id) => id !== bookId)
        : [...prev.offlineBookIds, bookId];
      return { ...prev, offlineBookIds: next };
    });
  }, []);

  const toggleChapterComplete = useCallback((chapterId: string) => {
    setState((prev) => {
      const exists = prev.completedChapterIds.includes(chapterId);
      const next = exists
        ? prev.completedChapterIds.filter((id) => id !== chapterId)
        : [...prev.completedChapterIds, chapterId];
      return { ...prev, completedChapterIds: next };
    });
  }, []);

  const saveSession = useCallback((session: ActiveQuizSession) => {
    setState((prev) => ({
      ...prev,
      activeSessions: {
        ...prev.activeSessions,
        [session.testId]: session,
      },
    }));
  }, []);

  const clearSession = useCallback((testId: string) => {
    setState((prev) => {
      const next = { ...prev.activeSessions };
      delete next[testId];
      return { ...prev, activeSessions: next };
    });
  }, []);

  const recordAttempt = useCallback((attempt: TestAttempt) => {
    setState((prev) => {
      const nextSessions = { ...prev.activeSessions };
      delete nextSessions[attempt.testId];
      const nextWeekly = [...prev.weeklyActivity];
      nextWeekly[nextWeekly.length - 1] = Math.min(
        100,
        (nextWeekly[nextWeekly.length - 1] ?? 0) + 25
      );
      return {
        ...prev,
        activeSessions: nextSessions,
        attempts: [attempt, ...prev.attempts],
        lastActiveDate: getTodayIso(),
        weeklyActivity: nextWeekly,
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    const fresh: StudyState = {
      streakDays: 0,
      lastActiveDate: getTodayIso(),
      language: 'en',
      bookmarkedQuestionIds: [],
      offlineBookIds: [],
      completedChapterIds: [],
      activeSessions: {},
      attempts: [],
      weeklyActivity: [0, 0, 0, 0, 0, 0, 0],
    };
    setState(fresh);
  }, []);

  return {
    state,
    setLanguage,
    toggleLanguage,
    toggleBookmark,
    toggleOfflineBook,
    toggleChapterComplete,
    saveSession,
    clearSession,
    recordAttempt,
    resetProgress,
  };
}
