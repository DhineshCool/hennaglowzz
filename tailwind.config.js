/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ivory: '#FAF7F2',
        sandstone: '#EFF2EC',
        forest: '#163024',
        emeraldBot: '#1E4D38',
        sage: '#536A5D',
        mossDark: '#0D1712',
        forestCard: '#14221B',
        forestSurface: '#101C16',
        gold: '#C69749',
        amberGold: '#E0B262',
      },
      animation: {
        'slow-spin': 'slowSpin 80s linear infinite',
      },
      keyframes: {
        slowSpin: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
};
