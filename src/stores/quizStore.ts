import { create } from 'zustand';
import {
  QuizSession,
  Question,
  UserAnswer,
  QuizMode,
  Subject,
  Difficulty,
} from '../types/quiz.types';

interface QuizState {
  currentSession: QuizSession | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  startQuiz: (
    subject: Subject,
    mode: QuizMode,
    questions: Question[],
    difficulty: Difficulty
  ) => void;
  answerQuestion: (answer: string, timeSpent: number) => void;
  nextQuestion: () => void;
  endQuiz: () => void;
  resetQuiz: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  updateDifficulty: (difficulty: Difficulty) => void;
}

export const useQuizStore = create<QuizState>((set, get) => ({
  currentSession: null,
  isLoading: false,
  error: null,

  startQuiz: (subject, mode, questions, difficulty) => {
    const session: QuizSession = {
      id: crypto.randomUUID(),
      subject,
      mode,
      questions,
      currentQuestionIndex: 0,
      answers: [],
      startTime: Date.now(),
      difficulty,
      streak: 0,
      wrongStreak: 0,
      totalCorrect: 0,
      totalWrong: 0,
      completed: false,
    };
    set({ currentSession: session, error: null });
  },

  answerQuestion: (answer, timeSpent) => {
    const state = get();
    if (!state.currentSession) return;

    const currentQuestion =
      state.currentSession.questions[state.currentSession.currentQuestionIndex];
    const isCorrect = answer === currentQuestion.correctAnswer;

    const userAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer: answer,
      isCorrect,
      timeSpent,
      timestamp: Date.now(),
    };

    set((state) => {
      if (!state.currentSession) return state;

      return {
        currentSession: {
          ...state.currentSession,
          answers: [...state.currentSession.answers, userAnswer],
          streak: isCorrect ? state.currentSession.streak + 1 : 0,
          wrongStreak: !isCorrect ? state.currentSession.wrongStreak + 1 : 0,
          totalCorrect: state.currentSession.totalCorrect + (isCorrect ? 1 : 0),
          totalWrong: state.currentSession.totalWrong + (isCorrect ? 0 : 1),
        },
      };
    });
  },

  nextQuestion: () => {
    set((state) => {
      if (!state.currentSession) return state;

      const nextIndex = state.currentSession.currentQuestionIndex + 1;
      const completed = nextIndex >= state.currentSession.questions.length;

      return {
        currentSession: {
          ...state.currentSession,
          currentQuestionIndex: nextIndex,
          completed,
          endTime: completed ? Date.now() : state.currentSession.endTime,
        },
      };
    });
  },

  endQuiz: () => {
    set((state) => {
      if (!state.currentSession) return state;

      return {
        currentSession: {
          ...state.currentSession,
          completed: true,
          endTime: Date.now(),
        },
      };
    });
  },

  resetQuiz: () => {
    set({ currentSession: null, error: null, isLoading: false });
  },

  setLoading: (loading) => {
    set({ isLoading: loading });
  },

  setError: (error) => {
    set({ error });
  },

  updateDifficulty: (difficulty) => {
    set((state) => {
      if (!state.currentSession) return state;

      return {
        currentSession: {
          ...state.currentSession,
          difficulty,
        },
      };
    });
  },
}));
