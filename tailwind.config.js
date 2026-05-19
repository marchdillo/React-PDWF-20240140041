/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        t1red: '#C8102E',
        t1dark: '#0A0A0A',
        t1gray: '#1A1A1A',
        t1gold: '#FFD700',
        t1silver: '#C0C0C0',
      },
      fontFamily: {
        display: ['Bebas Neue', 'cursive'],
        body: ['Rajdhani', 'sans-serif'],
        mono: ['Share Tech Mono', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'flicker': 'flicker 3s linear infinite',
        'scan': 'scan 4s linear infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(40px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        glow: { '0%': { textShadow: '0 0 10px #C8102E, 0 0 20px #C8102E' }, '100%': { textShadow: '0 0 20px #C8102E, 0 0 40px #C8102E, 0 0 60px #C8102E' } },
        flicker: { '0%, 95%, 100%': { opacity: '1' }, '96%': { opacity: '0.8' }, '98%': { opacity: '0.9' } },
        scan: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(100vh)' } },
      },
    },
  },
  plugins: [],
}
