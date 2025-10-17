export interface Squad {
  id: string;
  name: string;
  description: string;
  emoji: string;
  members: SquadMember[];
  createdBy: string;
  createdAt: number;
  totalXP: number;
  challenges: SquadChallenge[];
  maxMembers: number;
}

export interface SquadMember {
  userId: string;
  username: string;
  avatar: string;
  level: number;
  xp: number;
  joinedAt: number;
  isAdmin: boolean;
  streak: number;
}

export interface SquadChallenge {
  id: string;
  name: string;
  description: string;
  goal: {
    type: 'total_quizzes' | 'total_xp' | 'perfect_scores' | 'study_time';
    target: number;
  };
  progress: number;
  startDate: number;
  endDate: number;
  reward: {
    xp: number;
    badge?: string;
  };
  completed: boolean;
}

export interface ChatMessage {
  id: string;
  squadId: string;
  userId: string;
  username: string;
  avatar: string;
  message: string;
  timestamp: number;
  reactions: ChatReaction[];
}

export interface ChatReaction {
  emoji: string;
  userId: string;
  username: string;
}

export interface Friend {
  userId: string;
  username: string;
  avatar: string;
  level: number;
  streak: number;
  lastActive: number;
  mutualSquads: string[];
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string;
  avatar: string;
  level: number;
  xp: number;
  quizzesCompleted: number;
  streak: number;
  isCurrentUser?: boolean;
}

export type LeaderboardType = 'global' | 'squad' | 'friends' | 'subject';
