import confetti from 'canvas-confetti';

export const triggerConfetti = (type: 'small' | 'medium' | 'large' | 'epic' = 'medium') => {
  const configs = {
    small: {
      particleCount: 50,
      spread: 40,
      origin: { y: 0.7 },
    },
    medium: {
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    },
    large: {
      particleCount: 200,
      spread: 90,
      origin: { y: 0.5 },
    },
    epic: {
      particleCount: 300,
      spread: 120,
      origin: { y: 0.4 },
      ticks: 200,
    },
  };

  const config = configs[type];

  confetti({
    ...config,
    colors: ['#FF6B35', '#004E89', '#00D9FF', '#39FF14', '#FFD700'],
  });
};

export const triggerStreakCelebration = (streakCount: number) => {
  if (streakCount >= 10) {
    triggerConfetti('epic');
    // Additional fireworks effect
    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FF6B35', '#FFD700'],
      });
    }, 100);
    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#00D9FF', '#39FF14'],
      });
    }, 200);
  } else if (streakCount >= 5) {
    triggerConfetti('large');
  } else if (streakCount >= 3) {
    triggerConfetti('medium');
  }
};

export const triggerLevelUpCelebration = () => {
  // Explosion from center
  confetti({
    particleCount: 150,
    spread: 360,
    origin: { x: 0.5, y: 0.5 },
    colors: ['#FFD700', '#FF6B35', '#00D9FF'],
    ticks: 150,
  });

  // Follow up with stars
  setTimeout(() => {
    confetti({
      particleCount: 50,
      spread: 100,
      startVelocity: 45,
      origin: { x: 0.5, y: 0.3 },
      shapes: ['star'],
      colors: ['#FFD700'],
    });
  }, 300);
};

export const triggerPerfectScoreCelebration = () => {
  const duration = 3000;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 2,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#00D9FF', '#39FF14'],
    });

    confetti({
      particleCount: 2,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#FF6B35', '#FFD700'],
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };

  frame();
};

export const triggerBadgeCelebration = (rarity: string) => {
  const configs: Record<string, any> = {
    common: { type: 'small' },
    rare: { type: 'medium' },
    epic: { type: 'large' },
    legendary: { type: 'epic' },
  };

  const config = configs[rarity] || configs.common;
  triggerConfetti(config.type);

  if (rarity === 'legendary') {
    triggerPerfectScoreCelebration();
  }
};

export const triggerBossBattleVictory = () => {
  // Multiple explosions
  const count = 5;
  const interval = 200;

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: {
          x: Math.random(),
          y: Math.random() * 0.6 + 0.2,
        },
        colors: ['#FF6B35', '#FFD700', '#00D9FF'],
      });
    }, i * interval);
  }
};
