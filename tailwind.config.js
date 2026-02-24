/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        grim: {
          void: '#05000a',  // Deepest obsidian black
          panel: '#0d0218', // Deep shadowy purple
          cyan: '#bf00ff',  // Electric Neon Purple (replacing cyan)
          purple: '#9333ea', // Deep Purple
          pink: '#f0abfc',  // Pastel Purple/Light
          yellow: '#ffffff', // Pure White for high contrast
          alert: '#d8b4fe', // Muted Purple
          'text-main': '#ffffff',
          'text-muted': '#a855f7', // Purple muted text
          accent: '#bf00ff', // Primary Accent as vibrant purple
        }
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'width-expand': 'width-expand 0.3s ease-out forwards',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #bf00ff, 0 0 10px #bf00ff' },
          '100%': { boxShadow: '0 0 10px #bf00ff, 0 0 20px #bf00ff, 0 0 30px #bf00ff' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'width-expand': {
          '0%': { width: '0%', left: '50%' },
          '100%': { width: '100%', left: '0%' },
        },
      }
    },
  },
  plugins: [],
}
