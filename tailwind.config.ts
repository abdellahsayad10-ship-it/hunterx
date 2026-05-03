import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '1.5rem',
          lg: '2rem',
          xl: '2.5rem',
        },
      },
      colors: {
        primary: {
          50: '#f2efff',
          100: '#e8e1ff',
          200: '#d5c9ff',
          300: '#b8a3ff',
          500: '#7c5cff',
          600: '#6a47ff',
          700: '#5630f5'
        },
        accent: {
          500: '#27a2ff',
          600: '#1083e6'
        }
      },
      boxShadow: {
        soft: '0 18px 70px rgba(86, 48, 245, 0.12)',
        card: '0 18px 40px rgba(15, 23, 42, 0.08)',
      },
      backgroundImage: {
        mesh: 'radial-gradient(circle at top, rgba(124,92,255,.18), transparent 35%), radial-gradient(circle at 90% 10%, rgba(39,162,255,.18), transparent 22%)'
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' }
        }
      },
      animation: {
        'fade-up': 'fadeUp .35s ease-out',
        float: 'float 5s ease-in-out infinite'
      }
    },
  },
  plugins: [],
};

export default config;
