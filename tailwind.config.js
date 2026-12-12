/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        skyday: {
          top: '#CBE4FD',
          mid: '#E3F1FE',
          soft: '#F2F8FE',
        },
        ink: {
          DEFAULT: '#111318',
          muted: '#5E6875',
          subtle: '#8A95A5',
        },
        night: {
          top: '#162943',
          mid: '#0F1F35',
          deep: '#0A1526',
        },
        sneaker: '#FACC15',
        pad: '#DC2626',
        whatsapp: '#25D366',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Space Grotesk"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        arabic: ['"Cairo"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        pill: '0 10px 30px -8px rgba(17, 19, 24, 0.14), 0 1px 2px rgba(17, 19, 24, 0.06)',
        polaroid: '0 24px 48px -16px rgba(15, 23, 42, 0.18), 0 4px 12px -2px rgba(15, 23, 42, 0.08)',
        'polaroid-hover': '0 32px 64px -16px rgba(15, 23, 42, 0.24), 0 8px 20px -4px rgba(15, 23, 42, 0.1)',
      },
    },
  },
  plugins: [],
};
