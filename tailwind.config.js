/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        pastel: {
          w1: '#A5B4FC', // Week 1: Soft Indigo/Blue
          w1Dark: '#4F46E5',
          w1Light: '#EEF2FF',
          w2: '#F472B6', // Week 2: Rosy Pink
          w2Dark: '#DB2777',
          w2Light: '#FDF2F8',
          w3: '#34D399', // Week 3: Mint Teal
          w3Dark: '#059669',
          w3Light: '#ECFDF5',
          w4: '#FBBF24', // Week 4: Amber Gold
          w4Dark: '#D97706',
          w4Light: '#FFFBEB',
          w5: '#A78BFA', // Week 5: Soft Lavender
          w5Dark: '#7C3AED',
          w5Light: '#F5F3FF',
          bg: '#F8FAF8',
          card: '#FFFFFF',
        },
      },
      boxShadow: {
        glow: '0 0 35px rgba(99, 102, 241, 0.18)',
        subtle: '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
      },
      fontFamily: {
        serif: ['ui-serif', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
