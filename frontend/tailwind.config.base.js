/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fbf5',
          100: '#dbf5e6',
          200: '#b8ebce',
          300: '#87daab',
          400: '#4CAF82',
          500: '#3FA071',
          600: '#2F825A',
          700: '#28684A',
          800: '#23533D',
          900: '#1F4533',
        },
        sky: {
          400: '#5B8DEF',
          500: '#4A7AE0',
          600: '#3E67C2',
        },
        warm: {
          400: '#FF9F43',
          500: '#F08C2E',
        },
        soft: {
          400: '#FF6B9D',
          500: '#F05A8B',
        },
        cream: {
          50: '#FFF9F2',
          100: '#FFF1E1',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans SC"', 'system-ui', 'sans-serif'],
        mono: ['"Roboto Mono"', 'monospace'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(31, 38, 135, 0.07)',
        'soft': '0 4px 20px rgba(76, 175, 130, 0.12)',
        'float': '0 20px 40px -12px rgba(0,0,0,0.1)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
        'bounce-soft': 'bounce-soft 1s ease-in-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
}
