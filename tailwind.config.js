/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Epilogue', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
      },
      colors: {
        ink: '#0E1418',
        muted: '#6B7680',
        accent: '#8A9BA8',
        paper: '#FFFFFF',
        soft: '#F3F4F5',
        panel: '#D7DADE',
        dark: '#111417',
        darkmuted: '#8A9099',
        line: '#E6E7E9',
      },
    },
  },
  plugins: [],
};
