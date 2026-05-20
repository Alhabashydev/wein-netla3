import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        arabic: ['Cairo', 'Tajawal', 'IBM Plex Sans Arabic', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 80px rgba(0, 0, 0, 0.35)',
        glow: '0 0 0 1px rgba(255,255,255,0.08), 0 20px 60px rgba(255,255,255,0.04)',
      },
      colors: {
        ink: '#050505',
        card: 'rgba(255,255,255,0.055)',
        line: 'rgba(255,255,255,0.10)',
      },
    },
  },
  plugins: [],
} satisfies Config;
