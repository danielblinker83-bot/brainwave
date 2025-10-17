import React from 'react';
import { motion } from 'framer-motion';
import { Question } from '../../types/quiz.types';
import { Card } from '../ui/Card';

interface QuestionCardProps {
  question: Question;
  selectedAnswer: string | null;
  onSelectAnswer: (answer: string) => void;
  showResult: boolean;
  questionNumber: number;
  totalQuestions: number;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedAnswer,
  onSelectAnswer,
  showResult,
  questionNumber,
  totalQuestions,
}) => {
  return (
    <Card className="max-w-4xl mx-auto">
      {/* Question header */}
      <div className="mb-6">
        <div className="text-sm text-gray-400 mb-2">
          Vraag {questionNumber} / {totalQuestions}
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">
          {question.question}
        </h2>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-brand-blue/20 text-brand-cyan text-xs font-semibold rounded-full">
            {question.topic}
          </span>
          <span className={`
            px-3 py-1 text-xs font-semibold rounded-full
            ${question.difficulty === 'makkelijk' ? 'bg-green-500/20 text-green-400' : ''}
            ${question.difficulty === 'gemiddeld' ? 'bg-yellow-500/20 text-yellow-400' : ''}
            ${question.difficulty === 'moeilijk' ? 'bg-orange-500/20 text-orange-400' : ''}
            ${question.difficulty === 'expert' ? 'bg-red-500/20 text-red-400' : ''}
          `}>
            {question.difficulty}
          </span>
        </div>
      </div>

      {/* Image if available */}
      {question.imageUrl && (
        <div className="mb-6 rounded-xl overflow-hidden">
          <img src={question.imageUrl} alt="Question illustration" className="w-full" />
        </div>
      )}

      {/* Answer options */}
      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === option;
          const isCorrect = option === question.correctAnswer;
          const showCorrect = showResult && isCorrect;
          const showWrong = showResult && isSelected && !isCorrect;

          return (
            <motion.button
              key={index}
              onClick={() => !showResult && onSelectAnswer(option)}
              disabled={showResult}
              whileHover={!showResult ? { scale: 1.02, x: 4 } : {}}
              whileTap={!showResult ? { scale: 0.98 } : {}}
              className={`
                w-full p-4 rounded-xl text-left font-medium transition-all duration-200
                border-2 disabled:cursor-not-allowed
                ${!showResult && !isSelected ? 'bg-dark-elevated border-white/10 hover:border-brand-cyan' : ''}
                ${!showResult && isSelected ? 'bg-brand-cyan/20 border-brand-cyan' : ''}
                ${showCorrect ? 'bg-green-500/20 border-green-500 animate-pulse-glow' : ''}
                ${showWrong ? 'bg-red-500/20 border-red-500 animate-shake' : ''}
              `}
            >
              <div className="flex items-center justify-between">
                <span className="text-white">{option}</span>
                {showCorrect && <span className="text-2xl">✓</span>}
                {showWrong && <span className="text-2xl">✗</span>}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Explanation (shown after answer) */}
      {showResult && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-6 p-4 bg-brand-blue/10 border border-brand-cyan/30 rounded-xl"
        >
          <div className="text-sm font-semibold text-brand-cyan mb-2">
            Uitleg:
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            {question.explanation}
          </p>
        </motion.div>
      )}
    </Card>
  );
};
