import { Badge } from '../types/gamification.types';

export const BADGES: Omit<Badge, 'unlockedAt'>[] = [
  // Quiz completion badges
  {
    id: 'first_quiz',
    name: 'Beginner',
    description: 'Voltooi je eerste quiz',
    icon: '🎯',
    rarity: 'common',
    criteria: { type: 'quiz_count', threshold: 1 },
    reward: { xp: 50 },
  },
  {
    id: 'studeerbuddy',
    name: 'Studeerbuddy',
    description: 'Voltooi 10 quizzen',
    icon: '📚',
    rarity: 'common',
    criteria: { type: 'quiz_count', threshold: 10 },
    reward: { xp: 100 },
  },
  {
    id: 'quiz_master',
    name: 'Quiz Master',
    description: 'Voltooi 50 quizzen',
    icon: '🏆',
    rarity: 'rare',
    criteria: { type: 'quiz_count', threshold: 50 },
    reward: { xp: 500, avatarItem: 'golden_hoodie' },
  },
  {
    id: 'quiz_legend',
    name: 'Quiz Legend',
    description: 'Voltooi 100 quizzen',
    icon: '👑',
    rarity: 'epic',
    criteria: { type: 'quiz_count', threshold: 100 },
    reward: { xp: 1000, avatarItem: 'crown' },
  },

  // Perfect score badges
  {
    id: 'perfect_start',
    name: 'Perfectionist',
    description: 'Behaal je eerste perfecte score',
    icon: '💯',
    rarity: 'rare',
    criteria: { type: 'perfect_score', threshold: 1 },
    reward: { xp: 200 },
  },
  {
    id: 'perfect_5',
    name: 'Consistent Excellence',
    description: 'Behaal 5 perfecte scores',
    icon: '⭐',
    rarity: 'epic',
    criteria: { type: 'perfect_score', threshold: 5 },
    reward: { xp: 500, avatarItem: 'star_glasses' },
  },
  {
    id: 'perfect_20',
    name: 'Flawless',
    description: 'Behaal 20 perfecte scores',
    icon: '💎',
    rarity: 'legendary',
    criteria: { type: 'perfect_score', threshold: 20 },
    reward: { xp: 2000, avatarItem: 'diamond_chain' },
  },

  // Streak badges
  {
    id: 'streak_3',
    name: 'On Fire',
    description: '3 dagen op rij gestudeerd',
    icon: '🔥',
    rarity: 'common',
    criteria: { type: 'streak', threshold: 3 },
    reward: { xp: 100 },
  },
  {
    id: 'streak_7',
    name: 'Week Warrior',
    description: '7 dagen op rij gestudeerd',
    icon: '💪',
    rarity: 'rare',
    criteria: { type: 'streak', threshold: 7 },
    reward: { xp: 300 },
  },
  {
    id: 'streak_30',
    name: 'Grinder',
    description: '30 dagen op rij gestudeerd',
    icon: '🚀',
    rarity: 'epic',
    criteria: { type: 'streak', threshold: 30 },
    reward: { xp: 1000, avatarItem: 'flame_hoodie' },
  },
  {
    id: 'streak_100',
    name: 'Unstoppable',
    description: '100 dagen op rij gestudeerd',
    icon: '🌟',
    rarity: 'legendary',
    criteria: { type: 'streak', threshold: 100 },
    reward: { xp: 5000, avatarItem: 'legendary_aura' },
  },

  // Boss battle badges
  {
    id: 'first_boss',
    name: 'Boss Slayer',
    description: 'Versla je eerste boss',
    icon: '⚔️',
    rarity: 'rare',
    criteria: { type: 'boss_battle', threshold: 1 },
    reward: { xp: 500 },
  },
  {
    id: 'boss_master',
    name: 'Boss Master',
    description: 'Versla 10 bosses',
    icon: '🗡️',
    rarity: 'epic',
    criteria: { type: 'boss_battle', threshold: 10 },
    reward: { xp: 2000, avatarItem: 'warrior_helmet' },
  },

  // Teach mode badges
  {
    id: 'first_teach',
    name: 'Teacher',
    description: 'Leg een concept uit in Teach Mode',
    icon: '👨‍🏫',
    rarity: 'common',
    criteria: { type: 'teach_mode', threshold: 1 },
    reward: { xp: 100 },
  },
  {
    id: 'teach_master',
    name: 'Master Teacher',
    description: 'Leg 20 concepten uit in Teach Mode',
    icon: '🎓',
    rarity: 'epic',
    criteria: { type: 'teach_mode', threshold: 20 },
    reward: { xp: 1000, avatarItem: 'teacher_glasses' },
  },

  // Mastery badges
  {
    id: 'first_mastery',
    name: 'Specialist',
    description: 'Master een onderwerp',
    icon: '🏅',
    rarity: 'rare',
    criteria: { type: 'mastery', threshold: 1 },
    reward: { xp: 300 },
  },
  {
    id: 'mastery_5',
    name: 'Expert',
    description: 'Master 5 onderwerpen',
    icon: '🎖️',
    rarity: 'epic',
    criteria: { type: 'mastery', threshold: 5 },
    reward: { xp: 800, avatarItem: 'expert_badge' },
  },
  {
    id: 'mastery_all_subject',
    name: 'Subject Master',
    description: 'Master alle onderwerpen van een vak',
    icon: '🏆',
    rarity: 'legendary',
    criteria: { type: 'mastery', threshold: 15 },
    reward: { xp: 3000, avatarItem: 'master_robe' },
  },

  // Study time badges
  {
    id: 'study_10h',
    name: 'Dedicated',
    description: 'Studeer 10 uur in totaal',
    icon: '⏰',
    rarity: 'common',
    criteria: { type: 'study_time', threshold: 600 }, // minutes
    reward: { xp: 200 },
  },
  {
    id: 'study_50h',
    name: 'Committed',
    description: 'Studeer 50 uur in totaal',
    icon: '⌚',
    rarity: 'rare',
    criteria: { type: 'study_time', threshold: 3000 },
    reward: { xp: 800 },
  },
  {
    id: 'study_100h',
    name: 'Scholar',
    description: 'Studeer 100 uur in totaal',
    icon: '📖',
    rarity: 'epic',
    criteria: { type: 'study_time', threshold: 6000 },
    reward: { xp: 2000, avatarItem: 'scholar_hat' },
  },

  // XP milestone badges
  {
    id: 'xp_1000',
    name: 'Rising Star',
    description: 'Verdien 1,000 XP',
    icon: '✨',
    rarity: 'common',
    criteria: { type: 'xp_milestone', threshold: 1000 },
    reward: { xp: 100 },
  },
  {
    id: 'xp_5000',
    name: 'Shining Bright',
    description: 'Verdien 5,000 XP',
    icon: '🌟',
    rarity: 'rare',
    criteria: { type: 'xp_milestone', threshold: 5000 },
    reward: { xp: 500 },
  },
  {
    id: 'xp_10000',
    name: 'Superstar',
    description: 'Verdien 10,000 XP',
    icon: '💫',
    rarity: 'epic',
    criteria: { type: 'xp_milestone', threshold: 10000 },
    reward: { xp: 1000, avatarItem: 'halo' },
  },
  {
    id: 'xp_50000',
    name: 'Legend',
    description: 'Verdien 50,000 XP',
    icon: '🌠',
    rarity: 'legendary',
    criteria: { type: 'xp_milestone', threshold: 50000 },
    reward: { xp: 5000, avatarItem: 'legendary_wings' },
  },
];

export const getBadgeById = (id: string): (Omit<Badge, 'unlockedAt'> | undefined) => {
  return BADGES.find((badge) => badge.id === id);
};

export const getBadgesByRarity = (rarity: string) => {
  return BADGES.filter((badge) => badge.rarity === rarity);
};
