# 🧠 BRAINWAVE - Rotterdam Style Learning App

**The dopest learning app for Dutch students** (12-18 jaar, VMBO/HAVO/VWO/Gymnasium). Think Duolingo meets TikTok meets Impulse Brain Training but for school subjects.

## 🔥 Features Built

### Core Features (Completed)
- ✅ **Coach Jay AI Buddy** - Your Rotterdam street-style motivational AI coach with contextual responses
- ✅ **15 School Subjects** - Nederlands, Wiskunde, Biologie, Geschiedenis, and 11 more
- ✅ **AI-Powered Quizzes** - Questions generated via Gemini 2.0 Flash
- ✅ **Adaptive Difficulty** - Gets harder when you excel, easier when you struggle
- ✅ **XP & Leveling System** - Full gamification with exponential level curve
- ✅ **Streak System** - Daily streaks with 3 freeze mechanics
- ✅ **Badge System** - 25+ badges (Common, Rare, Epic, Legendary)
- ✅ **Sound Effects** - Web Audio API generated tones
- ✅ **Confetti Celebrations** - canvas-confetti for achievements
- ✅ **Dark Mode** - Default dark theme with Rotterdam color palette
- ✅ **LocalStorage Persistence** - All data saved client-side

## 🚀 Getting Started

### The app is already running at: http://localhost:5173

### To restart later:
```bash
cd brainwave
npm run dev
```

## 🎮 How to Use

1. **Enter your name** on the welcome screen
2. **Choose a subject** from 15 available options
3. **Take quizzes** - Answer 20 AI-generated questions
4. **Earn XP & badges** - Level up and unlock achievements
5. **Build streaks** - Study daily to maintain your streak
6. **Check dashboard** - View your stats and progress

## 🎨 Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom design system
- **State**: Zustand (localStorage persistence)
- **Routing**: React Router v6
- **AI**: Google Gemini 2.0 Flash
- **Animations**: Framer Motion + canvas-confetti
- **Icons**: Lucide React

## 🎯 Key Features

### Coach Jay AI
- Contextual responses based on performance
- Rotterdam street style Nederlands + English slang
- Animated avatar with speech bubbles
- Mood-based styling

### Gamification
- **XP**: 10 per correct answer + bonuses
- **Leveling**: Exponential curve
- **Badges**: 25+ across 8 categories
- **Streaks**: Daily with 3 freezes/month

### Quiz Engine
- AI-generated questions via Gemini
- 4 difficulty levels
- Adaptive difficulty adjustment
- Visual feedback + explanations

## 📝 API Key

Already configured in `.env.local`:
```
VITE_GEMINI_API_KEY=AIzaSyBZMix8mOWYNUZaqykt0ua0tS0R8PnRfMY
```

## 🏆 Status

**MVP Complete** ✅
- Core quiz functionality working
- AI question generation live
- Full gamification system
- Coach Jay personality active
- All animations and sounds working

Yo, start learning! 💪🔥
