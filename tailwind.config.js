/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cafe: {
          50:  '#fdf6ec',
          100: '#fdebd0',
          200: '#f5c98a',
          300: '#e09b5a',
          400: '#c4732b',
          500: '#a0510f',
          600: '#7c3b0d',
          700: '#5a2a08',
          800: '#3d1c02',
          900: '#1a0a00',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up':      'fadeUp 0.6s ease forwards',
        'fade-up-slow': 'fadeUp 0.8s ease forwards',
        'fade-in':      'fadeIn 0.6s ease forwards',
      },
    },
  },
  plugins: [],
}
