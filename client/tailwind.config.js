/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: {
          50: '#f3f4f6',
          100: '#e8eaee',
          200: '#c4c9d4',
          300: '#9aa3b4',
          400: '#6b7a94',
          500: '#4a5568',
          600: '#374151',
          700: '#252f3f',
          800: '#161e2d',
          900: '#0d1117',
          950: '#070b10',
        },
        emerald: {
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        },
        rose: {
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
        },
        amber: {
          400: '#fbbf24',
          500: '#f59e0b',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      boxShadow: {
        'glow-green': '0 0 20px rgba(16, 185, 129, 0.3)',
        'glow-red': '0 0 20px rgba(244, 63, 94, 0.3)',
        'inner-dark': 'inset 0 2px 8px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [],
};
