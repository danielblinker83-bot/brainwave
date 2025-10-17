import { XPConfig } from '../types/gamification.types';

export const XP_CONFIG: XPConfig = {
  correctAnswer: 10,
  perfectQuiz: 100,
  streakBonus: {
    3: 20,
    5: 50,
    10: 150,
    30: 500,
  },
  dailyLogin: 5,
  teachMode: 2, // 2x multiplier
  bossBattle: 500,
  squadChallenge: 200,
};

export const QUIZ_MODES = {
  regular: {
    name: 'Regular Quiz',
    questionCount: 20,
    description: 'Standaard quiz met 20 vragen',
    icon: '📝',
  },
  test: {
    name: 'Test Mode',
    questionCount: 40,
    description: 'Lange quiz met 40 vragen',
    icon: '📋',
  },
  unlimited: {
    name: 'Unlimited',
    questionCount: Infinity,
    description: 'Quiz zonder einde',
    icon: '∞',
  },
  expert: {
    name: 'Expert Mode',
    questionCount: 20,
    description: 'Alleen moeilijke vragen',
    icon: '🎓',
  },
  boss: {
    name: 'Boss Battle',
    questionCount: 10,
    description: 'Versla de boss!',
    icon: '⚔️',
  },
};

export const MASTERY_THRESHOLDS = {
  beginner: 0,
  practicing: 10, // 10 questions answered
  mastered: 50, // 50 questions with 80%+ accuracy
  expert: 100, // 100 questions with 90%+ accuracy
};

export const SPACED_REPETITION_INTERVALS = {
  // Days between reviews based on performance
  again: 0, // Review immediately
  hard: 1, // Review tomorrow
  good: 3, // Review in 3 days
  easy: 7, // Review in 1 week
};

export const APP_CONFIG = {
  appName: 'Brainwave',
  version: '1.0.0',
  defaultLanguage: 'nl',
  maxSquadMembers: 8,
  minSquadMembers: 4,
  streakFreezeLimit: 3,
  dailyStudyGoalMinutes: 30,
};

export const DIFFICULTY_ADJUSTMENT = {
  increaseThreshold: 0.85, // Increase difficulty if accuracy > 85%
  decreaseThreshold: 0.5, // Decrease difficulty if accuracy < 50%
  minResponseTime: 10000, // Consider "fast" if < 10 seconds
};

export const CELEBRATION_TRIGGERS = {
  perfectQuiz: true,
  levelUp: true,
  newBadge: true,
  streak: [3, 5, 10, 30, 100],
  bossBattle: true,
};
