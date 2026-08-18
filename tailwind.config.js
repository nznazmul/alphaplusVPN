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
        nordic: {
          darkest: '#050914',
          dark: '#080E1E',
          card: '#0F172A',
          cardHover: '#162238',
          cardBorder: '#1E293B',
          accent: '#00E5FF',
          accentGlow: 'rgba(0, 229, 255, 0.35)',
          teal: '#00F5D4',
          green: '#10B981',
          greenGlow: 'rgba(16, 185, 129, 0.35)',
          blue: '#3A86FF',
          blueGlow: 'rgba(58, 134, 255, 0.35)',
          purple: '#7928CA',
          red: '#EF4444',
          amber: '#F59E0B',
          muted: '#64748B',
          light: '#F8FAFC',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Outfit"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'radar-ping': 'radarPing 3s cubic-bezier(0, 0, 0.2, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
        'float': 'float 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        radarPing: {
          '0%': { transform: 'scale(0.95)', opacity: '0.8' },
          '75%, 100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      },
      boxShadow: {
        'neon-cyan': '0 0 25px -5px rgba(0, 229, 255, 0.5), 0 0 10px -5px rgba(0, 229, 255, 0.3)',
        'neon-green': '0 0 25px -5px rgba(16, 185, 129, 0.5), 0 0 10px -5px rgba(16, 185, 129, 0.3)',
        'neon-blue': '0 0 25px -5px rgba(58, 134, 255, 0.5), 0 0 10px -5px rgba(58, 134, 255, 0.3)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
