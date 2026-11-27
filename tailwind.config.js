/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#07080D',
        surface: '#0E1118',
        elevated: '#141925',
        cyan: {
          ice: '#38BDF8',
          glow: '#0EA5E9',
        },
        gold: {
          eng: '#E5B869',
        },
        novair: {
          bg: '#0A0B0E',
          surface: '#111318',
          lime: '#C8F135',
          rose: '#B0697A',
          ink: '#F7F7F5',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Syne"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        arabic: ['"Cairo"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
