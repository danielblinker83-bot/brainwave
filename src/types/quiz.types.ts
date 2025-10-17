export type Difficulty = 'makkelijk' | 'gemiddeld' | 'moeilijk' | 'expert';

export type QuizMode = 'regular' | 'test' | 'unlimited' | 'expert' | 'boss';

export type Subject =
  | 'Nederlands'
  | 'Wiskunde'
  | 'Biologie'
  | 'Geschiedenis'
  | 'Aardrijkskunde'
  | 'Engels'
  | 'Scheikunde'
  | 'Natuurkunde'
  | 'Frans'
  | 'Duits'
  | 'Economie'
  | 'Tekenen'
  | 'Muziek'
  | 'Lichamelijke Opvoeding'
  | 'Filosofie';

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  topic: string;
  subject: Subject;
  difficulty: Difficulty;
  imageUrl?: string;
}

export interface QuizSession {
  id: string;
  subject: Subject;
  mode: QuizMode;
  questions: Question[];
  currentQuestionIndex: number;
  answers: UserAnswer[];
  startTime: number;
  endTime?: number;
  difficulty: Difficulty;
  streak: number;
  wrongStreak: number;
  totalCorrect: number;
  totalWrong: number;
  completed: boolean;
}

export interface UserAnswer {
  questionId: string;
  selectedAnswer: string;
  isCorrect: boolean;
  timeSpent: number; // milliseconds
  timestamp: number;
}

export interface QuizResult {
  sessionId: string;
  subject: Subject;
  mode: QuizMode;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  accuracy: number; // percentage
  totalTime: number; // milliseconds
  averageTimePerQuestion: number;
  xpEarned: number;
  badgesEarned: string[];
  isPerfectScore: boolean;
  difficulty: Difficulty;
  timestamp: number;
}
