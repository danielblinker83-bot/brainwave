import { Subject, Difficulty } from './quiz.types';

export type MasteryLevel = 'beginner' | 'practicing' | 'mastered' | 'expert';

export interface TopicMastery {
  subject: Subject;
  topic: string;
  level: MasteryLevel;
  questionsAnswered: number;
  correctAnswers: number;
  lastPracticed: number;
  nextReview?: number; // For spaced repetition
}

export interface PreQuizLesson {
  subject: Subject;
  topic: string;
  dialogue: DialogueLine[];
  keyPoints: string[];
  duration: number; // estimated minutes
}

export interface DialogueLine {
  speaker: 'Thomas' | 'Sofia';
  text: string;
  emotion?: 'excited' | 'curious' | 'explaining' | 'summarizing';
}

export interface TeachModeSession {
  id: string;
  subject: Subject;
  topic: string;
  userExplanation: string;
  aiEvaluation: {
    understanding: number; // 0-100
    feedback: string;
    missingPoints: string[];
    strengths: string[];
  };
  xpEarned: number;
  timestamp: number;
}

export interface Flashcard {
  id: string;
  subject: Subject;
  topic: string;
  front: string;
  back: string;
  difficulty: Difficulty;
  lastReviewed?: number;
  nextReview?: number;
  timesReviewed: number;
  confidence: 'low' | 'medium' | 'high';
}

export interface StudyPack {
  id: string;
  name: string;
  subject: Subject;
  createdAt: number;
  sourceText: string;
  summary: string;
  flashcards: Flashcard[];
  quiz: {
    questions: string[];
  };
  mindMap?: MindMapData;
  audioOverview?: string; // dialogue text
}

export interface MindMapData {
  center: string;
  branches: MindMapBranch[];
}

export interface MindMapBranch {
  id: string;
  label: string;
  subbranches: string[];
  connectionsTo: number[]; // indices of other branches
  color: string;
  position?: { x: number; y: number };
}

export interface SpacedRepetitionCard {
  id: string;
  flashcardId: string;
  nextReview: number; // timestamp
  interval: number; // days
  easeFactor: number; // 1.3 - 2.5
  repetitions: number;
}

export interface StudySession {
  id: string;
  subject: Subject;
  startTime: number;
  endTime?: number;
  duration: number; // minutes
  activities: StudyActivity[];
  xpEarned: number;
}

export interface StudyActivity {
  type: 'quiz' | 'flashcards' | 'teach_mode' | 'lesson' | 'mind_map' | 'audio';
  timestamp: number;
  duration: number; // minutes
}

export interface StudyPlan {
  userId: string;
  dailyGoal: number; // minutes
  weeklySchedule: DailyPlan[];
  upcomingReviews: SpacedRepetitionCard[];
  priorityTopics: TopicMastery[];
  generatedAt: number;
}

export interface DailyPlan {
  date: string; // ISO date
  subjects: Subject[];
  topics: string[];
  estimatedMinutes: number;
  completed: boolean;
}

export interface SchoolGrade {
  subject: Subject;
  grade: number; // 1-10 scale
  date: string;
  topic?: string;
  notes?: string;
}
