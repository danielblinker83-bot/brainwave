import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuizStore } from '../stores/quizStore';
import { useUserStore } from '../stores/userStore';
import { geminiService } from '../services/geminiService';
import { gamificationService } from '../services/gamificationService';
import { soundService } from '../services/soundService';
import { QuestionCard } from '../components/quiz/QuestionCard';
import { CoachJay } from '../components/gamification/CoachJay';
import { XPBar } from '../components/gamification/XPBar';
import { Subject } from '../types/quiz.types';
import { Button } from '../components/ui/Button';
import { triggerConfetti, triggerPerfectScoreCelebration } from '../utils/celebrations';
import { ArrowLeft } from 'lucide-react';

export const QuizPage: React.FC = () => {
  const { subject } = useParams<{ subject: string }>();
  const navigate = useNavigate();
  const { currentSession, startQuiz, answerQuestion, nextQuestion, resetQuiz, setLoading, setError } = useQuizStore();
  const { addXP, incrementQuizCompleted, incrementPerfectScore, stats } = useUserStore();

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [startTime, setStartTime] = useState(Date.now());
  const [coachContext, setCoachContext] = useState<any>('idle');

  useEffect(() => {
    if (subject) {
      initializeQuiz();
    }

    return () => resetQuiz();
  }, [subject]);

  const initializeQuiz = async () => {
    try {
      setLoading(true);
      const questions = await geminiService.generateQuestions(
        subject as Subject,
        'Algemeen',
        'gemiddeld',
        20
      );
      startQuiz(subject as Subject, 'regular', questions, 'gemiddeld');
    } catch (error) {
      setError('Kon quiz niet laden. Probeer het opnieuw.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectAnswer = (answer: string) => {
    if (showResult || !currentSession) return;

    setSelectedAnswer(answer);
    const timeSpent = Date.now() - startTime;

    answerQuestion(answer, timeSpent);
    setShowResult(true);

    const currentQuestion = currentSession.questions[currentSession.currentQuestionIndex];
    const isCorrect = answer === currentQuestion.correctAnswer;

    // Coach Jay feedback
    if (isCorrect) {
      soundService.playCorrect();
      if (currentSession.streak >= 3) {
        setCoachContext('streak');
        triggerConfetti('medium');
      } else {
        setCoachContext('correct');
        triggerConfetti('small');
      }
    } else {
      soundService.playWrong();
      if (currentSession.wrongStreak >= 3) {
        setCoachContext('struggle');
      } else {
        setCoachContext('wrong');
      }
    }
  };

  const handleNext = () => {
    if (!currentSession) return;

    setSelectedAnswer(null);
    setShowResult(false);
    setStartTime(Date.now());
    setCoachContext('idle');
    nextQuestion();

    if (currentSession.currentQuestionIndex + 1 >= currentSession.questions.length) {
      handleQuizComplete();
    }
  };

  const handleQuizComplete = () => {
    if (!currentSession) return;

    const isPerfect = currentSession.totalCorrect === currentSession.questions.length;
    const xp = gamificationService.calculateXP(
      {
        sessionId: currentSession.id,
        subject: currentSession.subject,
        mode: currentSession.mode,
        totalQuestions: currentSession.questions.length,
        correctAnswers: currentSession.totalCorrect,
        wrongAnswers: currentSession.totalWrong,
        accuracy: (currentSession.totalCorrect / currentSession.questions.length) * 100,
        totalTime: Date.now() - currentSession.startTime,
        averageTimePerQuestion: (Date.now() - currentSession.startTime) / currentSession.questions.length,
        xpEarned: 0,
        badgesEarned: [],
        isPerfectScore: isPerfect,
        difficulty: currentSession.difficulty,
        timestamp: Date.now(),
      },
      stats.streak.current
    );

    addXP(xp);
    incrementQuizCompleted();

    if (isPerfect) {
      incrementPerfectScore();
      triggerPerfectScoreCelebration();
      soundService.playBadge();
      setCoachContext('perfectQuiz');
    }

    setTimeout(() => navigate('/'), 3000);
  };

  if (!currentSession) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="spinner" />
      </div>
    );
  }

  if (currentSession.completed) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <h1 className="text-6xl font-bold gradient-text mb-6">
            Quiz Voltooid! 🎉
          </h1>
          <p className="text-3xl text-white mb-4">
            {currentSession.totalCorrect} / {currentSession.questions.length} correct
          </p>
          <div className="text-xl text-gray-400">
            Je wordt doorgestuurd...
          </div>
        </motion.div>
      </div>
    );
  }

  const currentQuestion = currentSession.questions[currentSession.currentQuestionIndex];

  return (
    <div className="min-h-screen bg-dark-bg p-4 md:p-8">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-6">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => navigate('/subjects')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
            Terug
          </button>
          <XPBar />
        </div>

        {/* Progress */}
        <div className="w-full h-2 bg-dark-elevated rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-brand-cyan to-brand-blue"
            initial={{ width: 0 }}
            animate={{
              width: `${((currentSession.currentQuestionIndex + 1) / currentSession.questions.length) * 100}%`,
            }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Question */}
      <QuestionCard
        question={currentQuestion}
        selectedAnswer={selectedAnswer}
        onSelectAnswer={handleSelectAnswer}
        showResult={showResult}
        questionNumber={currentSession.currentQuestionIndex + 1}
        totalQuestions={currentSession.questions.length}
      />

      {/* Next button */}
      {showResult && (
        <div className="max-w-4xl mx-auto mt-6">
          <Button
            variant="primary"
            size="lg"
            onClick={handleNext}
            className="w-full"
          >
            {currentSession.currentQuestionIndex + 1 < currentSession.questions.length
              ? 'Volgende Vraag'
              : 'Afronden'}
          </Button>
        </div>
      )}

      {/* Coach Jay */}
      <CoachJay
        context={coachContext}
        streakCount={currentSession.streak}
        wrongStreak={currentSession.wrongStreak}
      />
    </div>
  );
};
