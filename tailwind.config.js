/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        toxic: '#A6FF00',
        'dirty-yellow': '#FFD84D',
        'muted-white': '#E8E8E8',
        rust: '#C44900',
        magenta: '#FF00A8',
        dark: '#050505',
      },
      fontFamily: {
        kanit: ['Kanit', 'sans-serif'],
        anton: ['Anton', 'sans-serif'],
        bebas: ['"Bebas Neue"', 'sans-serif'],
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        blink: 'blink 1.4s ease-in-out infinite',
        marquee: 'marquee 38s linear infinite',
        'marquee-rev': 'marqueeRev 38s linear infinite',
        ticker: 'ticker 30s linear infinite',
        'spin-slow': 'spin 10s linear infinite',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        grain: 'grain 8s steps(10) infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-18px) rotate(2deg)' },
          '66%': { transform: 'translateY(-8px) rotate(-1deg)' },
        },
        blink: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0.1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeRev: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        ticker: {
          '0%': { transform: 'translateX(100vw)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        pulseGlow: {
          '0%,100%': { boxShadow: '0 0 25px #A6FF00, 0 0 50px rgba(166,255,0,0.4)' },
          '50%': { boxShadow: '0 0 8px #A6FF00, 0 0 15px rgba(166,255,0,0.2)' },
        },
        grain: {
          '0%,100%': { transform: 'translate(0,0)' },
          '10%': { transform: 'translate(-5%,-10%)' },
          '20%': { transform: 'translate(-15%,5%)' },
          '30%': { transform: 'translate(7%,-25%)' },
          '40%': { transform: 'translate(-5%,25%)' },
          '50%': { transform: 'translate(-15%,10%)' },
          '60%': { transform: 'translate(15%,0%)' },
          '70%': { transform: 'translate(0%,15%)' },
          '80%': { transform: 'translate(3%,35%)' },
          '90%': { transform: 'translate(-10%,10%)' },
        },
      },
    },
  },
  plugins: [],
}

