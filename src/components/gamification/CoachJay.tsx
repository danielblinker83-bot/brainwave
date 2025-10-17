import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { coachJayService } from '../../services/coachJayService';
import { CoachJayContext } from '../../types/gamification.types';

interface CoachJayProps {
  context: CoachJayContext;
  streakCount?: number;
  level?: number;
  wrongStreak?: number;
  studyMinutes?: number;
  bossBattlePhase?: 'start' | 'halfHealth' | 'win' | 'lose';
}

export const CoachJay: React.FC<CoachJayProps> = ({
  context,
  streakCount,
  level,
  wrongStreak,
  studyMinutes,
  bossBattlePhase,
}) => {
  const [message, setMessage] = useState<string | null>(null);
  const [mood, setMood] = useState<'happy' | 'encouraging' | 'excited' | 'proud' | 'motivating'>('happy');
  const [animation, setAnimation] = useState<'bounce' | 'celebrate' | 'thinking' | undefined>();

  useEffect(() => {
    if (context !== 'idle') {
      const response = coachJayService.getResponse(context, {
        streakCount,
        level,
        wrongStreak,
        studyMinutes,
        bossBattlePhase,
      });

      setMessage(response.message);
      setMood(response.mood);
      setAnimation(response.animation);

      // Auto-hide after 5 seconds
      const timeout = setTimeout(() => setMessage(null), 5000);
      return () => clearTimeout(timeout);
    }
  }, [context, streakCount, level, wrongStreak, studyMinutes, bossBattlePhase]);

  const avatarAnimations = {
    bounce: {
      y: [0, -15, 0],
      transition: { repeat: 3, duration: 0.4 },
    },
    celebrate: {
      rotate: [0, -10, 10, -10, 10, 0],
      scale: [1, 1.1, 1, 1.1, 1],
      transition: { duration: 0.8 },
    },
    thinking: {
      rotate: [-5, 5, -5],
      transition: { repeat: Infinity, duration: 1.5 },
    },
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Avatar */}
      <motion.div
        className={`
          w-24 h-24 bg-gradient-to-br from-brand-orange via-brand-blue to-brand-cyan
          rounded-full flex items-center justify-center cursor-pointer
          shadow-lg border-4 border-white/20
        `}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={animation ? avatarAnimations[animation] : { y: [0, -10, 0] }}
        transition={{
          y: {
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
      >
        <span className="text-5xl">💪</span>
      </motion.div>

      {/* Speech Bubble */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.8 }}
            className="absolute bottom-full right-0 mb-4 mr-2 max-w-xs pointer-events-none"
          >
            <div
              className={`
                px-4 py-3 rounded-2xl shadow-2xl border-2 relative
                ${mood === 'excited' ? 'bg-brand-orange/90 border-brand-gold' : ''}
                ${mood === 'happy' ? 'bg-brand-blue/90 border-brand-cyan' : ''}
                ${mood === 'encouraging' ? 'bg-brand-cyan/90 border-brand-green' : ''}
                ${mood === 'proud' ? 'bg-brand-gold/90 border-brand-orange' : ''}
                ${mood === 'motivating' ? 'bg-brand-green/90 border-brand-cyan' : ''}
                backdrop-blur-sm
              `}
            >
              <p className="text-sm font-medium text-white whitespace-pre-line">
                {message}
              </p>

              {/* Triangle pointer */}
              <div
                className={`
                  absolute -bottom-2 right-8 w-4 h-4 transform rotate-45
                  ${mood === 'excited' ? 'bg-brand-orange/90 border-r-2 border-b-2 border-brand-gold' : ''}
                  ${mood === 'happy' ? 'bg-brand-blue/90 border-r-2 border-b-2 border-brand-cyan' : ''}
                  ${mood === 'encouraging' ? 'bg-brand-cyan/90 border-r-2 border-b-2 border-brand-green' : ''}
                  ${mood === 'proud' ? 'bg-brand-gold/90 border-r-2 border-b-2 border-brand-orange' : ''}
                  ${mood === 'motivating' ? 'bg-brand-green/90 border-r-2 border-b-2 border-brand-cyan' : ''}
                `}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
