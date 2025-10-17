import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUserStore } from '../stores/userStore';
import { Card } from '../components/ui/Card';
import { XPBar } from '../components/gamification/XPBar';
import { StreakCounter } from '../components/gamification/StreakCounter';
import { ArrowLeft, Trophy, Award, Target, Clock } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { username, stats } = useUserStore();

  return (
    <div className="min-h-screen bg-dark-bg p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft size={20} />
            Terug
          </button>

          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-2">
            Dashboard
          </h1>
          <p className="text-gray-400 text-lg">
            Je progress, {username}
          </p>
        </div>

        {/* Stats overview */}
        <div className="mb-8">
          <Card className="mb-6">
            <XPBar />
          </Card>

          <Card>
            <StreakCounter />
          </Card>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="text-center">
              <div className="text-brand-cyan mb-2">
                <Trophy size={32} className="mx-auto" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                {stats.quizzesCompleted}
              </div>
              <div className="text-sm text-gray-400">Quizzen Voltooid</div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="text-center">
              <div className="text-brand-gold mb-2">
                <Award size={32} className="mx-auto" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                {stats.perfectScores}
              </div>
              <div className="text-sm text-gray-400">Perfect Scores</div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="text-center">
              <div className="text-brand-green mb-2">
                <Target size={32} className="mx-auto" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                {stats.totalQuestionsAnswered > 0
                  ? Math.round((stats.totalCorrectAnswers / stats.totalQuestionsAnswered) * 100)
                  : 0}
                %
              </div>
              <div className="text-sm text-gray-400">Nauwkeurigheid</div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="text-center">
              <div className="text-brand-orange mb-2">
                <Clock size={32} className="mx-auto" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                {Math.floor(stats.studyTimeMinutes / 60)}h
              </div>
              <div className="text-sm text-gray-400">Studie Tijd</div>
            </Card>
          </motion.div>
        </div>

        {/* Badges */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-white mb-4">Badges</h2>
          {stats.badges.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {stats.badges.map((badge) => (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <Card className={`text-center badge-${badge.rarity}`}>
                    <div className="text-4xl mb-2">{badge.icon}</div>
                    <div className="text-xs font-semibold text-white">
                      {badge.name}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <Card className="text-center py-12">
              <p className="text-gray-400">
                Nog geen badges. Start een quiz om badges te verdienen!
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
