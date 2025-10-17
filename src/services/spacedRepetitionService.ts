import { SpacedRepetitionCard, Flashcard } from '../types/learning.types';
import { SPACED_REPETITION_INTERVALS } from '../constants/config';

type Performance = 'again' | 'hard' | 'good' | 'easy';

class SpacedRepetitionService {
  calculateNextReview(
    card: SpacedRepetitionCard,
    performance: Performance
  ): SpacedRepetitionCard {
    let newInterval = card.interval;
    let newEaseFactor = card.easeFactor;
    let newRepetitions = card.repetitions;

    switch (performance) {
      case 'again':
        newInterval = 0;
        newRepetitions = 0;
        newEaseFactor = Math.max(1.3, card.easeFactor - 0.2);
        break;

      case 'hard':
        newInterval = Math.max(1, Math.floor(card.interval * 1.2));
        newEaseFactor = Math.max(1.3, card.easeFactor - 0.15);
        newRepetitions = card.repetitions + 1;
        break;

      case 'good':
        if (card.repetitions === 0) {
          newInterval = 1;
        } else if (card.repetitions === 1) {
          newInterval = 6;
        } else {
          newInterval = Math.floor(card.interval * card.easeFactor);
        }
        newRepetitions = card.repetitions + 1;
        break;

      case 'easy':
        if (card.repetitions === 0) {
          newInterval = 4;
        } else {
          newInterval = Math.floor(card.interval * card.easeFactor * 1.3);
        }
        newEaseFactor = Math.min(2.5, card.easeFactor + 0.15);
        newRepetitions = card.repetitions + 1;
        break;
    }

    const nextReview = Date.now() + newInterval * 24 * 60 * 60 * 1000; // Convert days to ms

    return {
      ...card,
      interval: newInterval,
      easeFactor: newEaseFactor,
      repetitions: newRepetitions,
      nextReview,
    };
  }

  getDueCards(cards: SpacedRepetitionCard[]): SpacedRepetitionCard[] {
    const now = Date.now();
    return cards.filter((card) => card.nextReview <= now);
  }

  createCard(flashcardId: string): SpacedRepetitionCard {
    return {
      id: crypto.randomUUID(),
      flashcardId,
      nextReview: Date.now(), // Due immediately
      interval: 0,
      easeFactor: 2.5,
      repetitions: 0,
    };
  }

  getStudyQueue(
    cards: SpacedRepetitionCard[],
    limit: number = 20
  ): SpacedRepetitionCard[] {
    const dueCards = this.getDueCards(cards);

    // Sort by priority: cards with 0 interval first, then by nextReview date
    return dueCards
      .sort((a, b) => {
        if (a.interval === 0 && b.interval !== 0) return -1;
        if (a.interval !== 0 && b.interval === 0) return 1;
        return a.nextReview - b.nextReview;
      })
      .slice(0, limit);
  }

  getReviewStats(cards: SpacedRepetitionCard[]): {
    dueNow: number;
    dueToday: number;
    dueTomorrow: number;
    dueThisWeek: number;
  } {
    const now = Date.now();
    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);
    const endOfTomorrow = new Date(endOfToday);
    endOfTomorrow.setDate(endOfTomorrow.getDate() + 1);
    const endOfWeek = new Date(endOfToday);
    endOfWeek.setDate(endOfWeek.getDate() + 7);

    return {
      dueNow: cards.filter((c) => c.nextReview <= now).length,
      dueToday: cards.filter((c) => c.nextReview <= endOfToday.getTime()).length,
      dueTomorrow: cards.filter((c) => c.nextReview <= endOfTomorrow.getTime()).length,
      dueThisWeek: cards.filter((c) => c.nextReview <= endOfWeek.getTime()).length,
    };
  }
}

export const spacedRepetitionService = new SpacedRepetitionService();
