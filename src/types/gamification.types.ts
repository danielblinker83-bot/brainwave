export type BadgeRarity = 'common' | 'rare' | 'epic' | 'legendary';

export type BadgeCriteriaType =
  | 'quiz_count'
  | 'perfect_score'
  | 'streak'
  | 'mastery'
  | 'teach_mode'
  | 'boss_battle'
  | 'squad_challenge'
  | 'study_time'
  | 'xp_milestone';

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: BadgeRarity;
  criteria: {
    type: BadgeCriteriaType;
    threshold: number;
    subject?: string;
  };
  reward?: {
    xp: number;
    avatarItem?: string;
  };
  unlockedAt?: number;
}

export interface StreakData {
  current: number;
  longest: number;
  lastActiveDate: string; // ISO date string
  freezesAvailable: number;
  freezesUsedThisMonth: number;
}

export interface XPConfig {
  correctAnswer: number;
  perfectQuiz: number;
  streakBonus: Record<number, number>;
  dailyLogin: number;
  teachMode: number; // multiplier
  bossBattle: number;
  squadChallenge: number;
}

export interface UserStats {
  totalXP: number;
  level: number;
  quizzesCompleted: number;
  perfectScores: number;
  totalQuestionsAnswered: number;
  totalCorrectAnswers: number;
  streak: StreakData;
  badges: Badge[];
  studyTimeMinutes: number;
  lastActive: number;
}

export interface AvatarItem {
  id: string;
  name: string;
  category: 'head' | 'body' | 'accessory' | 'background';
  icon: string;
  unlockRequirement?: {
    type: 'xp' | 'badge' | 'level';
    value: string | number;
  };
  unlocked: boolean;
}

export interface UserAvatar {
  head: string;
  body: string;
  accessory: string;
  background: string;
}

export type CoachJayContext =
  | 'idle'
  | 'correct'
  | 'wrong'
  | 'streak'
  | 'struggle'
  | 'levelup'
  | 'return'
  | 'longSession'
  | 'bossBattle'
  | 'perfectQuiz';

export interface CoachJayResponse {
  message: string;
  mood: 'happy' | 'encouraging' | 'excited' | 'proud' | 'motivating';
  animation?: 'bounce' | 'celebrate' | 'thinking';
}
