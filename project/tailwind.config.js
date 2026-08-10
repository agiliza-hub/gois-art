/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050505',
          900: '#0a0a0a',
          800: '#111111',
          700: '#1a1a1a',
          600: '#242424',
          500: '#2e2e2e',
          400: '#3d3d3d',
        },
        volt: {
          50: '#fffbe6',
          100: '#fff3b0',
          200: '#ffe600',
          300: '#ffd400',
          400: '#ffb700',
          500: '#f59e00',
          600: '#cc8800',
          700: '#996600',
        },
        lead: {
          700: '#1c1f22',
          600: '#26292d',
          500: '#34383d',
          400: '#4a4f55',
          300: '#6b7178',
        },
        cyber: {
          accent: '#00f0ff',
          success: '#22c55e',
          warning: '#f59e0b',
          error: '#ef4444',
        },
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        head: ['"Chakra Petch"', 'sans-serif'],
        body: ['Rajdhani', 'sans-serif'],
      },
      clipPath: {
        'diag-bl': 'polygon(0 0, 100% 0, 100% 100%, 0 88%)',
        'diag-tr': 'polygon(0 0, 100% 0, 100% 88%, 0 100%)',
        'cut-corner': 'polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px))',
        'cut-corner-sm': 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))',
      },
      animation: {
        'glow-pulse': 'glowPulse 2.4s ease-in-out infinite',
        'scan': 'scan 3s linear infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'flicker': 'flicker 4s linear infinite',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 12px rgba(255,183,0,0.5), 0 0 24px rgba(255,183,0,0.25)' },
          '50%': { boxShadow: '0 0 22px rgba(255,183,0,0.85), 0 0 44px rgba(255,183,0,0.45)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        flicker: {
          '0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%': { opacity: '1' },
          '20%, 24%, 55%': { opacity: '0.55' },
        },
      },
    },
  },
  plugins: [],
};
