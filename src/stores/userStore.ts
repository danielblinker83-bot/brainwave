import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  UserStats,
  Badge,
  StreakData,
  UserAvatar,
  AvatarItem,
} from '../types/gamification.types';
import { SchoolGrade, TopicMastery } from '../types/learning.types';

interface UserState {
  // User identification
  userId: string;
  username: string;
  avatar: UserAvatar;
  avatarItems: AvatarItem[];

  // Stats
  stats: UserStats;

  // Learning progress
  topicMasteries: TopicMastery[];
  schoolGrades: SchoolGrade[];

  // Actions
  setUsername: (username: string) => void;
  addXP: (amount: number) => void;
  updateLevel: () => void;
  addBadge: (badge: Badge) => void;
  updateStreak: () => StreakData;
  useStreakFreeze: () => void;
  incrementQuizCompleted: () => void;
  incrementPerfectScore: () => void;
  addStudyTime: (minutes: number) => void;
  updateTopicMastery: (mastery: TopicMastery) => void;
  addSchoolGrade: (grade: SchoolGrade) => void;
  updateAvatar: (avatar: Partial<UserAvatar>) => void;
  unlockAvatarItem: (itemId: string) => void;
  resetUser: () => void;
}

const calculateLevel = (xp: number): number => {
  return Math.floor(Math.sqrt(xp / 50)) + 1;
};

const getInitialState = () => ({
  userId: crypto.randomUUID(),
  username: '',
  avatar: {
    head: 'default-head',
    body: 'default-hoodie',
    accessory: 'none',
    background: 'gradient-blue',
  },
  avatarItems: [
    {
      id: 'default-head',
      name: 'Basic Head',
      category: 'head' as const,
      icon: '😊',
      unlocked: true,
    },
    {
      id: 'default-hoodie',
      name: 'Basic Hoodie',
      category: 'body' as const,
      icon: '👕',
      unlocked: true,
    },
    {
      id: 'gradient-blue',
      name: 'Blue Gradient',
      category: 'background' as const,
      icon: '🌊',
      unlocked: true,
    },
  ],
  stats: {
    totalXP: 0,
    level: 1,
    quizzesCompleted: 0,
    perfectScores: 0,
    totalQuestionsAnswered: 0,
    totalCorrectAnswers: 0,
    streak: {
      current: 0,
      longest: 0,
      lastActiveDate: new Date().toISOString().split('T')[0],
      freezesAvailable: 3,
      freezesUsedThisMonth: 0,
    },
    badges: [],
    studyTimeMinutes: 0,
    lastActive: Date.now(),
  },
  topicMasteries: [],
  schoolGrades: [],
});

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      ...getInitialState(),

      setUsername: (username: string) => set({ username }),

      addXP: (amount: number) => {
        set((state) => {
          const newTotalXP = state.stats.totalXP + amount;
          const newLevel = calculateLevel(newTotalXP);
          return {
            stats: {
              ...state.stats,
              totalXP: newTotalXP,
              level: newLevel,
            },
          };
        });
      },

      updateLevel: () => {
        set((state) => ({
          stats: {
            ...state.stats,
            level: calculateLevel(state.stats.totalXP),
          },
        }));
      },

      addBadge: (badge: Badge) => {
        set((state) => {
          if (state.stats.badges.some((b) => b.id === badge.id)) {
            return state;
          }
          return {
            stats: {
              ...state.stats,
              badges: [...state.stats.badges, { ...badge, unlockedAt: Date.now() }],
            },
          };
        });
      },

      updateStreak: () => {
        const state = get();
        const today = new Date().toISOString().split('T')[0];
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        const lastDate = state.stats.streak.lastActiveDate;

        let newStreak = { ...state.stats.streak };

        if (lastDate === today) {
          // Already logged in today
          return newStreak;
        } else if (lastDate === yesterday) {
          // Continued streak
          newStreak = {
            ...newStreak,
            current: newStreak.current + 1,
            longest: Math.max(newStreak.longest, newStreak.current + 1),
            lastActiveDate: today,
          };
        } else {
          // Streak broken - reset
          newStreak = {
            ...newStreak,
            current: 1,
            lastActiveDate: today,
          };
        }

        set((state) => ({
          stats: {
            ...state.stats,
            streak: newStreak,
            lastActive: Date.now(),
          },
        }));

        return newStreak;
      },

      useStreakFreeze: () => {
        set((state) => ({
          stats: {
            ...state.stats,
            streak: {
              ...state.stats.streak,
              freezesAvailable: Math.max(0, state.stats.streak.freezesAvailable - 1),
              freezesUsedThisMonth: state.stats.streak.freezesUsedThisMonth + 1,
            },
          },
        }));
      },

      incrementQuizCompleted: () => {
        set((state) => ({
          stats: {
            ...state.stats,
            quizzesCompleted: state.stats.quizzesCompleted + 1,
          },
        }));
      },

      incrementPerfectScore: () => {
        set((state) => ({
          stats: {
            ...state.stats,
            perfectScores: state.stats.perfectScores + 1,
          },
        }));
      },

      addStudyTime: (minutes: number) => {
        set((state) => ({
          stats: {
            ...state.stats,
            studyTimeMinutes: state.stats.studyTimeMinutes + minutes,
          },
        }));
      },

      updateTopicMastery: (mastery: TopicMastery) => {
        set((state) => {
          const existingIndex = state.topicMasteries.findIndex(
            (m) => m.subject === mastery.subject && m.topic === mastery.topic
          );

          if (existingIndex >= 0) {
            const updated = [...state.topicMasteries];
            updated[existingIndex] = mastery;
            return { topicMasteries: updated };
          } else {
            return {
              topicMasteries: [...state.topicMasteries, mastery],
            };
          }
        });
      },

      addSchoolGrade: (grade: SchoolGrade) => {
        set((state) => ({
          schoolGrades: [...state.schoolGrades, grade],
        }));
      },

      updateAvatar: (avatar: Partial<UserAvatar>) => {
        set((state) => ({
          avatar: {
            ...state.avatar,
            ...avatar,
          },
        }));
      },

      unlockAvatarItem: (itemId: string) => {
        set((state) => ({
          avatarItems: state.avatarItems.map((item) =>
            item.id === itemId ? { ...item, unlocked: true } : item
          ),
        }));
      },

      resetUser: () => set(getInitialState()),
    }),
    {
      name: 'brainwave-user-storage',
    }
  )
);
