import React from 'react';
import { motion } from 'framer-motion';
import { useUserStore } from '../../stores/userStore';
import { gamificationService } from '../../services/gamificationService';
import { Zap } from 'lucide-react';

export const XPBar: React.FC = () => {
  const { stats } = useUserStore();
  const { totalXP, level } = stats;

  const progress = gamificationService.xpProgressInLevel(totalXP, level);

  return (
    <div className="w-full max-w-md">
      {/* Level and XP info */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-brand-gold to-brand-orange text-white font-bold shadow-lg">
            {level}
          </div>
          <div>
            <div className="text-xs text-gray-400">Level</div>
            <div className="text-sm font-bold text-white">Level {level}</div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-xs text-gray-400">XP</div>
          <div className="text-sm font-bold text-brand-cyan flex items-center gap-1">
            <Zap size={14} className="fill-brand-cyan" />
            {progress.current} / {progress.required}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="relative h-4 bg-dark-elevated rounded-full overflow-hidden border border-white/10">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)',
          }} />
        </div>

        {/* Progress fill */}
        <motion.div
          className="h-full bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-cyan bg-[length:200%_100%] relative"
          initial={{ width: 0 }}
          animate={{ width: `${progress.percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Animated shine effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </motion.div>

        {/* Percentage text */}
        {progress.percentage > 15 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-bold text-white drop-shadow-md">
              {Math.round(progress.percentage)}%
            </span>
          </div>
        )}
      </div>

      {/* Next level text */}
      <div className="mt-1 text-xs text-gray-500 text-center">
        {progress.required - progress.current} XP tot Level {level + 1}
      </div>
    </div>
  );
};
