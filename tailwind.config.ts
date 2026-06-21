import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        heat: {
          DEFAULT: '#F97316',
          red: '#EF4444',
          amber: '#F59E0B',
          rose: '#FB7185',
        },
        cool: {
          DEFAULT: '#0EA5E9',
          light: '#38BDF8',
          mist: '#BAE6FD',
          deep: '#0369A1',
          dark: '#0C4A6E',
        },
        brand: {
          bg: '#030711',
          card: 'rgba(255,255,255,0.03)',
          border: 'rgba(255,255,255,0.07)',
          navy: '#071A2E',
        },
      },
      backdropBlur: {
        glass: '24px',
      },
    },
  },
  plugins: [],
} satisfies Config
