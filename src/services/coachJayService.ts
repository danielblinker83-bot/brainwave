import { CoachJayContext, CoachJayResponse } from '../types/gamification.types';
import {
  getRandomResponse,
  getStreakResponse,
  getBossBattleResponse,
} from '../constants/coachJayLines';

class CoachJayService {
  getResponse(
    context: CoachJayContext,
    data?: {
      streakCount?: number;
      level?: number;
      wrongStreak?: number;
      studyMinutes?: number;
      bossBattlePhase?: 'start' | 'halfHealth' | 'win' | 'lose';
    }
  ): CoachJayResponse {
    // Handle special cases with data
    if (context === 'streak' && data?.streakCount) {
      return getStreakResponse(data.streakCount);
    }

    if (context === 'bossBattle' && data?.bossBattlePhase) {
      return getBossBattleResponse(data.bossBattlePhase);
    }

    if (context === 'levelup' && data?.level) {
      return {
        message: `🎉 LEVEL ${data.level} BEREIKT! Sheeeeesh! Je groeit echt hard! 🚀`,
        mood: 'excited',
        animation: 'celebrate',
      };
    }

    if (context === 'longSession' && data?.studyMinutes) {
      return {
        message: `${data.studyMinutes} minuten gestudeerd! Respect! 🌟 Even pauze?`,
        mood: 'proud',
      };
    }

    // Default to random response from context
    return getRandomResponse(context);
  }

  shouldShowEncouragement(wrongStreak: number): boolean {
    return wrongStreak >= 3;
  }

  shouldSuggestBreak(studyMinutes: number): boolean {
    return studyMinutes >= 30 && studyMinutes % 30 === 0;
  }

  getContextBasedOnPerformance(
    isCorrect: boolean,
    currentStreak: number,
    wrongStreak: number
  ): CoachJayContext {
    if (isCorrect) {
      if (currentStreak >= 3) {
        return 'streak';
      }
      return 'correct';
    } else {
      if (wrongStreak >= 3) {
        return 'struggle';
      }
      return 'wrong';
    }
  }
}

export const coachJayService = new CoachJayService();
