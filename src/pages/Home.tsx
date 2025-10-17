import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUserStore } from '../stores/userStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Brain, Sparkles, Zap, Users, Trophy } from 'lucide-react';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { username, setUsername, updateStreak } = useUserStore();
  const [tempUsername, setTempUsername] = useState('');
  const [showOnboarding, setShowOnboarding] = useState(!username);

  useEffect(() => {
    if (username) {
      updateStreak();
    }
  }, [username, updateStreak]);

  const handleStart = () => {
    if (tempUsername.trim()) {
      setUsername(tempUsername.trim());
      setShowOnboarding(false);
      setTimeout(() => navigate('/subjects'), 300);
    }
  };

  if (showOnboarding) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full"
        >
          {/* Logo */}
          <div className="text-center mb-8">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="inline-block text-8xl mb-4"
            >
              <Brain size={80} className="text-brand-cyan mx-auto" />
            </motion.div>
            <h1 className="text-5xl font-bold gradient-text mb-2">
              BRAINWAVE
            </h1>
            <p className="text-gray-400 text-lg">
              Rotterdam street style learning
            </p>
          </div>

          {/* Onboarding */}
          <div className="bg-dark-surface rounded-2xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-6">
              Yo, wat is je naam?
            </h2>

            <Input
              placeholder="Je naam..."
              value={tempUsername}
              onChange={(e) => setTempUsername(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleStart()}
              className="mb-6"
              autoFocus
            />

            <Button
              variant="primary"
              size="lg"
              onClick={handleStart}
              disabled={!tempUsername.trim()}
              className="w-full"
              icon={<Sparkles />}
            >
              Let's Go!
            </Button>

            {/* Features */}
            <div className="mt-8 space-y-3">
              {[
                { icon: <Zap />, text: 'AI-powered quizzen' },
                { icon: <Trophy />, text: 'Verdien badges & XP' },
                { icon: <Users />, text: 'Squad mode met vrienden' },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 text-gray-400"
                >
                  <div className="text-brand-cyan">{feature.icon}</div>
                  <span>{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg p-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl font-bold gradient-text mb-4">
            Welcome back, {username}! 💪
          </h1>
          <p className="text-xl text-gray-400">
            Ready to level up je kennis?
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-brand-cyan to-brand-blue p-8 rounded-2xl cursor-pointer"
            onClick={() => navigate('/subjects')}
          >
            <Brain size={48} className="mb-4" />
            <h2 className="text-3xl font-bold mb-2">Start Quiz</h2>
            <p className="text-white/80">Kies een vak en begin met leren</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-brand-orange to-brand-gold p-8 rounded-2xl cursor-pointer"
            onClick={() => navigate('/dashboard')}
          >
            <Trophy size={48} className="mb-4" />
            <h2 className="text-3xl font-bold mb-2">Dashboard</h2>
            <p className="text-white/80">Check je progress en stats</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
