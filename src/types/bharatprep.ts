export type ExamTrackId = 'all' | 'upsc' | 'ssc' | 'jee' | 'state';

export type AppTab = 'explore' | 'mocks' | 'library' | 'profile';

export type Language = 'en' | 'hi';

export interface BilingualQuestionCopy {
  intro: string;
  statements?: string[];
  ask?: string;
  options: [string, string, string, string];
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  tag: string;
  avgTimeSec: number;
  correctIndex: 0 | 1 | 2 | 3;
  en: BilingualQuestionCopy;
  hi: BilingualQuestionCopy;
}

export interface MockTest {
  id: string;
  title: string;
  shortTitle: string;
  exam: Exclude<ExamTrackId, 'all'>;
  examLabel: string;
  summary: string;
  durationMinutes: number;
  questionCountDisplay: number;
  marksCorrect: number;
  marksWrong: number;
  bilingualLabel: string;
  metaLine: string;
  featured?: boolean;
  questions: QuizQuestion[];
}

export interface BookChapter {
  id: string;
  number: number;
  title: string;
  readMinutes: number;
  keyPoints: string[];
  summary: string;
}

export interface ReferenceBook {
  id: string;
  title: string;
  author: string;
  edition: string;
  examTag: string;
  tracks: Exclude<ExamTrackId, 'all'>[];
  statusMeta: string;
  coverSrc: string;
  coverAlt: string;
  totalChapters: number;
  description: string;
  chapters: BookChapter[];
}

export interface ActiveQuizSession {
  testId: string;
  currentIndex: number;
  answers: Record<string, 0 | 1 | 2 | 3>;
  markedIds: string[];
  remainingSeconds: number;
  startedAt: number;
}

export interface TestAttempt {
  id: string;
  testId: string;
  testTitle: string;
  examLabel: string;
  completedAt: number;
  score: number;
  maxScore: number;
  correct: number;
  wrong: number;
  unattempted: number;
  accuracy: number;
  timeTakenSeconds: number;
  answers: Record<string, 0 | 1 | 2 | 3>;
}

export interface StudyState {
  streakDays: number;
  lastActiveDate: string;
  language: Language;
  bookmarkedQuestionIds: string[];
  offlineBookIds: string[];
  completedChapterIds: string[];
  activeSessions: Record<string, ActiveQuizSession>;
  attempts: TestAttempt[];
  weeklyActivity: number[];
}
