/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Brand colors
        'brand-orange': '#FF6B35',
        'brand-blue': '#004E89',
        'brand-cyan': '#00D9FF',
        'brand-green': '#39FF14',
        'brand-gold': '#FFD700',

        // Dark theme (default)
        'dark-bg': '#0A0E27',
        'dark-surface': '#151B3B',
        'dark-elevated': '#1E2749',

        // Subject colors
        'math-blue': '#3B82F6',
        'dutch-orange': '#F97316',
        'biology-green': '#10B981',
        'history-amber': '#F59E0B',
        'geography-teal': '#14B8A6',
        'english-indigo': '#6366F1',
        'chemistry-rose': '#F43F5E',
        'physics-sky': '#0EA5E9',
        'french-purple': '#A855F7',
        'german-violet': '#8B5CF6',
        'economy-emerald': '#059669',
        'art-pink': '#EC4899',
        'music-fuchsia': '#D946EF',
        'pe-lime': '#84CC16',
        'philosophy-slate': '#64748B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Bebas Neue', 'Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'shine': 'shine 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shine: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
      },
    },
  },
  plugins: [],
}
