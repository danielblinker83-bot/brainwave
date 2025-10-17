import { XP_CONFIG, MASTERY_THRESHOLDS } from '../constants/config';
import { BADGES } from '../constants/badges';
import { Badge, UserStats } from '../types/gamification.types';
import { QuizResult } from '../types/quiz.types';
import { TopicMastery, MasteryLevel } from '../types/learning.types';

class GamificationService {
  calculateXP(result: QuizResult, currentStreak: number): number {
    let xp = 0;

    // Base XP for correct answers
    xp += result.correctAnswers * XP_CONFIG.correctAnswer;

    // Perfect quiz bonus
    if (result.isPerfectScore) {
      xp += XP_CONFIG.perfectQuiz;
    }

    // Streak bonuses
    for (const [threshold, bonus] of Object.entries(XP_CONFIG.streakBonus)) {
      if (currentStreak >= parseInt(threshold)) {
        xp += bonus;
        break; // Only apply highest applicable bonus
      }
    }

    // Boss battle bonus
    if (result.mode === 'boss' && result.isPerfectScore) {
      xp += XP_CONFIG.bossBattle;
    }

    return xp;
  }

  calculateLevel(xp: number): number {
    return Math.floor(Math.sqrt(xp / 50)) + 1;
  }

  xpForNextLevel(currentLevel: number): number {
    return currentLevel * currentLevel * 50;
  }

  xpProgressInLevel(totalXP: number, currentLevel: number): {
    current: number;
    required: number;
    percentage: number;
  } {
    const xpForCurrent = (currentLevel - 1) * (currentLevel - 1) * 50;
    const xpForNext = currentLevel * currentLevel * 50;
    const xpInLevel = totalXP - xpForCurrent;
    const xpNeeded = xpForNext - xpForCurrent;

    return {
      current: xpInLevel,
      required: xpNeeded,
      percentage: (xpInLevel / xpNeeded) * 100,
    };
  }

  checkBadges(stats: UserStats, topicMasteries: TopicMastery[]): Badge[] {
    const newBadges: Badge[] = [];

    for (const badgeTemplate of BADGES) {
      // Skip if already unlocked
      if (stats.badges.some((b) => b.id === badgeTemplate.id)) {
        continue;
      }

      const { type, threshold } = badgeTemplate.criteria;
      let unlocked = false;

      switch (type) {
        case 'quiz_count':
          unlocked = stats.quizzesCompleted >= threshold;
          break;

        case 'perfect_score':
          unlocked = stats.perfectScores >= threshold;
          break;

        case 'streak':
          unlocked = stats.streak.current >= threshold || stats.streak.longest >= threshold;
          break;

        case 'mastery':
          const masteredCount = topicMasteries.filter(
            (m) => m.level === 'mastered' || m.level === 'expert'
          ).length;
          unlocked = masteredCount >= threshold;
          break;

        case 'study_time':
          unlocked = stats.studyTimeMinutes >= threshold;
          break;

        case 'xp_milestone':
          unlocked = stats.totalXP >= threshold;
          break;

        // boss_battle and teach_mode would need separate tracking
        default:
          break;
      }

      if (unlocked) {
        newBadges.push({
          ...badgeTemplate,
          unlockedAt: Date.now(),
        });
      }
    }

    return newBadges;
  }

  calculateMasteryLevel(
    questionsAnswered: number,
    correctAnswers: number
  ): MasteryLevel {
    const accuracy = questionsAnswered > 0 ? correctAnswers / questionsAnswered : 0;

    if (questionsAnswered >= MASTERY_THRESHOLDS.expert && accuracy >= 0.9) {
      return 'expert';
    } else if (questionsAnswered >= MASTERY_THRESHOLDS.mastered && accuracy >= 0.8) {
      return 'mastered';
    } else if (questionsAnswered >= MASTERY_THRESHOLDS.practicing) {
      return 'practicing';
    }

    return 'beginner';
  }

  updateTopicMastery(
    existing: TopicMastery | undefined,
    correct: boolean,
    subject: string,
    topic: string
  ): TopicMastery {
    const questionsAnswered = (existing?.questionsAnswered || 0) + 1;
    const correctAnswers = (existing?.correctAnswers || 0) + (correct ? 1 : 0);
    const level = this.calculateMasteryLevel(questionsAnswered, correctAnswers);

    return {
      subject: subject as any,
      topic,
      level,
      questionsAnswered,
      correctAnswers,
      lastPracticed: Date.now(),
    };
  }

  shouldTriggerBossBattle(mastery: TopicMastery): boolean {
    return mastery.level === 'mastered' && mastery.questionsAnswered >= 50;
  }
}

export const gamificationService = new GamificationService();
