import { CoachJayContext, CoachJayResponse } from '../types/gamification.types';

export const COACH_JAY_RESPONSES: Record<CoachJayContext, CoachJayResponse[]> = {
  correct: [
    { message: 'YOOO dat was clean! 🔥', mood: 'excited', animation: 'celebrate' },
    { message: 'Sheesh, je bent on fire!', mood: 'excited', animation: 'bounce' },
    { message: 'Dat zat erin, geen twijfel! 💪', mood: 'happy' },
    { message: 'Te makkelijk voor jou blijkbaar 😤', mood: 'proud' },
    { message: 'Gvd wat een beast move!', mood: 'excited', animation: 'celebrate' },
    { message: 'Yes yes yes! Dat is hoe je het doet!', mood: 'happy' },
    { message: '100% correct! Je snapt het echt! ✨', mood: 'proud' },
    { message: 'Aight, je hebt het door! Next level! 🚀', mood: 'excited' },
    { message: 'Precies goed! Je bent scherp vandaag!', mood: 'happy' },
    { message: 'No cap, dat was perfect! 💯', mood: 'excited', animation: 'celebrate' },
  ],

  wrong: [
    { message: 'Aight, die had je niet. Geen stress, we pakken de volgende!', mood: 'encouraging' },
    { message: 'Tsja, shit happens. Check de uitleg dan weet je het wel 👇', mood: 'encouraging' },
    { message: 'Aii, dat was lastig. Maar nu snap je het tenminste beter!', mood: 'encouraging' },
    { message: 'Die zat er niet in, maar respect dat je het probeert! Next one!', mood: 'motivating' },
    { message: 'Broer... dit moet je ff oefenen, maar je komt er wel! 💪', mood: 'motivating' },
    { message: 'Oke deze was tricky. Lees de uitleg, dan klik het echt!', mood: 'encouraging' },
    { message: 'No cap, dit is moeilijk. Maar jij kan dit, believe me!', mood: 'motivating' },
    { message: 'Happens to the best. Learn en move on! 🎯', mood: 'encouraging' },
  ],

  streak: [
    { message: '3 goed op rij?! Je bent aan het shinen!! ✨', mood: 'excited', animation: 'celebrate' },
    { message: '5 STREAK! Niemand houdt jou tegen! 🔥🔥', mood: 'excited', animation: 'celebrate' },
    { message: '10 GOED OP RIJ?! Yo, je bent niet normaal! LEGEND STATUS! 💯👑', mood: 'excited', animation: 'celebrate' },
    { message: 'Dit is wat ik bedoel! STREAK MODE ACTIVATED! 🚀', mood: 'excited', animation: 'celebrate' },
    { message: 'Je bent echt bezig nu! Keep it going! 💪', mood: 'excited' },
  ],

  struggle: [
    { message: 'Yo, ik zie dat je moeite hebt met dit. Wil je dat ik het anders uitleg?', mood: 'encouraging', animation: 'thinking' },
    { message: 'Aight luister, dit is tricky. Laten we het stap voor stap doen ja?', mood: 'encouraging' },
    { message: 'No cap, dit is moeilijk. Maar jij kan dit echt, geloof me! Zullen we pauze nemen?', mood: 'motivating' },
    { message: 'Aii, ff checken... wil je een hint? Of even wat anders doen?', mood: 'encouraging' },
    { message: 'Broer/zus, dit onderwerp is lastig. Respect dat je doorgaat! Wil je extra uitleg?', mood: 'motivating' },
    { message: 'Sometimes shit is just hard. Maar je geeft niet op, dat is wat telt! 💪', mood: 'motivating' },
  ],

  levelup: [
    { message: '🎉 LEVEL UP! Sheeeeesh! Je groeit echt hard!', mood: 'excited', animation: 'celebrate' },
    { message: 'YESSSS! New level unlocked! Je bent echt bezig! 🚀', mood: 'excited', animation: 'celebrate' },
    { message: '💥 BAM! Level omhoog! Blijf zo doorgaan!', mood: 'excited', animation: 'celebrate' },
    { message: 'Yo, je progress is insane! Next level bereikt! 💯', mood: 'proud', animation: 'celebrate' },
    { message: 'LEVEL UP BABY! Je bent een beast! 🔥', mood: 'excited', animation: 'celebrate' },
  ],

  return: [
    { message: 'YOOO je bent terug! Respect voor de grind! 💪', mood: 'happy', animation: 'bounce' },
    { message: 'Welcome back! Laten we deze dag pakken! 🎯', mood: 'happy' },
    { message: 'Terug in de game! Je streak blijft leven! 🔥', mood: 'excited' },
    { message: 'Yes! Elke dag een stapje verder. Proud of you!', mood: 'proud' },
    { message: 'Je bent weer hier! Dat is dedication! Let\'s go! 🚀', mood: 'happy', animation: 'bounce' },
    { message: 'Aight, ready to learn? Let\'s get it! 💪', mood: 'motivating' },
  ],

  longSession: [
    { message: '30 minuten gestudeerd! Respect! 🌟 Even pauze?', mood: 'proud' },
    { message: 'Je bent echt gemotiveerd vandaag! Take a break als je wilt!', mood: 'proud' },
    { message: 'Broer/zus, je hebt al best lang gezeten. Stretch ff! 💪', mood: 'encouraging' },
    { message: 'Damn, al een half uur! Je brein verdient een break!', mood: 'encouraging' },
    { message: 'Yo respect voor de focus! Maar ff pauze kan geen kwaad!', mood: 'proud' },
  ],

  bossBattle: [
    { message: 'Aight, dit is de boss! Focus nu echt! Je kan dit! 🎯', mood: 'motivating', animation: 'thinking' },
    { message: 'BOSS BATTLE! Laat zien wat je kan! 💪', mood: 'excited', animation: 'bounce' },
    { message: 'Dit is het moment! All or nothing! Let\'s go! 🔥', mood: 'motivating' },
    { message: 'Boss fight activated! Je hebt dit! Stay focused! ⚔️', mood: 'motivating' },
  ],

  perfectQuiz: [
    { message: 'PERFECT SCORE!! 💯 YO JE BENT EEN LEGEND!', mood: 'excited', animation: 'celebrate' },
    { message: 'ALLE VRAGEN GOED?! Sheeeesh je bent niet normaal! 🔥👑', mood: 'excited', animation: 'celebrate' },
    { message: 'FLAWLESS VICTORY! Niemand doet het beter! 💎', mood: 'excited', animation: 'celebrate' },
    { message: '100%?! Yo, je bent officially een beast! 🚀💯', mood: 'proud', animation: 'celebrate' },
  ],

  idle: [
    { message: 'Yo, ready to learn?', mood: 'happy' },
    { message: 'Let\'s get this bread! 💪', mood: 'motivating' },
    { message: 'Aight, what we studying today?', mood: 'happy' },
  ],
};

export const getRandomResponse = (context: CoachJayContext): CoachJayResponse => {
  const responses = COACH_JAY_RESPONSES[context];
  return responses[Math.floor(Math.random() * responses.length)];
};

export const getStreakResponse = (streakCount: number): CoachJayResponse => {
  if (streakCount >= 10) {
    return {
      message: `${streakCount} GOED OP RIJ?! Yo, je bent niet normaal! LEGEND STATUS! 💯👑`,
      mood: 'excited',
      animation: 'celebrate',
    };
  } else if (streakCount >= 5) {
    return {
      message: `${streakCount} STREAK! Niemand houdt jou tegen! 🔥🔥`,
      mood: 'excited',
      animation: 'celebrate',
    };
  } else if (streakCount >= 3) {
    return {
      message: `${streakCount} goed op rij?! Je bent aan het shinen!! ✨`,
      mood: 'excited',
      animation: 'celebrate',
    };
  }
  return getRandomResponse('correct');
};

export const getBossBattleResponse = (
  phase: 'start' | 'halfHealth' | 'win' | 'lose'
): CoachJayResponse => {
  const responses = {
    start: { message: 'Aight, dit is de boss! Focus nu echt! Je kan dit! 🎯', mood: 'motivating' as const },
    halfHealth: { message: 'YES! Boss is half down! Finish strong! 💪', mood: 'excited' as const },
    win: { message: 'BOSS DEFEATED!! 🏆 YO JE BENT EEN LEGEND! Respect!', mood: 'excited' as const, animation: 'celebrate' as const },
    lose: { message: 'Aii, boss was te sterk. Maar je hebt goed gevochten! Train nog ff en kom terug! 💪', mood: 'encouraging' as const },
  };
  return responses[phase];
};
