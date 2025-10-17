import React from 'react';
import { motion } from 'framer-motion';
import { useUserStore } from '../../stores/userStore';
import { Flame, Snowflake } from 'lucide-react';

export const StreakCounter: React.FC = () => {
  const { stats, useStreakFreeze } = useUserStore();
  const { streak } = stats;

  const handleUseFreeze = () => {
    if (streak.freezesAvailable > 0) {
      if (confirm('Wil je een streak freeze gebruiken? Dit beschermt je streak voor 1 dag.')) {
        useStreakFreeze();
      }
    }
  };

  return (
    <div className="flex items-center gap-4">
      {/* Streak display */}
      <motion.div
        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 rounded-xl"
        whileHover={{ scale: 1.05 }}
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [-5, 5, -5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="text-orange-500 drop-shadow-[0_0_10px_rgba(255,107,53,0.8)]"
        >
          <Flame size={24} className="fill-orange-500" />
        </motion.div>

        <div>
          <div className="text-xs text-gray-400">Streak</div>
          <div className="text-2xl font-bold text-white">
            {streak.current}
            <span className="text-sm text-gray-400 ml-1">dagen</span>
          </div>
        </div>
      </motion.div>

      {/* Longest streak */}
      <div className="px-3 py-2 bg-dark-elevated rounded-lg border border-white/10">
        <div className="text-xs text-gray-400">Langste</div>
        <div className="text-lg font-bold text-brand-cyan">
          {streak.longest}
        </div>
      </div>

      {/* Freeze availability */}
      <div className="flex items-center gap-2">
        <div className="text-xs text-gray-400">Freezes:</div>
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <motion.button
              key={i}
              onClick={i < streak.freezesAvailable ? handleUseFreeze : undefined}
              disabled={i >= streak.freezesAvailable}
              whileHover={i < streak.freezesAvailable ? { scale: 1.2, rotate: 10 } : {}}
              whileTap={i < streak.freezesAvailable ? { scale: 0.9 } : {}}
              className={`
                w-8 h-8 rounded-lg flex items-center justify-center transition-all
                ${i < streak.freezesAvailable
                  ? 'bg-blue-500/20 border border-blue-400 cursor-pointer hover:bg-blue-500/30'
                  : 'bg-dark-elevated border border-white/10 opacity-30 cursor-not-allowed'
                }
              `}
            >
              <Snowflake
                size={16}
                className={i < streak.freezesAvailable ? 'text-blue-400' : 'text-gray-600'}
              />
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};
