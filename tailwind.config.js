/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette — exact spec
        primary:   '#172B36',   // Oceanic Noir – dark background
        secondary: '#114C5A',   // Nocturnal Expedition – secondary dark
        accent:    '#FFC801',   // Forsythia – primary accent
        saffron:   '#FF9932',   // Deep Saffron – secondary accent
        light:     '#F1F6F4',   // Arctic Powder – light text/bg
        card:      '#D9E8E2',   // Mystic Mint – card bg
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        'fade-in':      'fadeIn 0.5s ease forwards',
        'slide-up':     'slideUp 0.5s ease forwards',
        'slide-down':   'slideDown 0.4s ease forwards',
        'pulse-slow':   'pulse-slow 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'float':        'float 6s ease-in-out infinite',
        'float-slow':   'float-slow 8s ease-in-out infinite',
        'shimmer':      'shimmer 3s ease-in-out infinite',
        'marquee':      'marquee 30s linear infinite',
        'spin-slow':    'spin-slow 4s linear infinite',
        'glow-pulse':   'glow-pulse 2s ease-in-out infinite',
        'bar-grow':     'bar-grow 0.8s cubic-bezier(0.34,1.56,0.64,1) forwards',
        'draw-path':    'draw-path 2s ease forwards',
        'particle-flow':'particle-flow 2.5s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%':   { opacity: '0', transform: 'translateY(-16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%':       { transform: 'translateY(-18px) rotate(1.5deg)' },
          '66%':       { transform: 'translateY(-8px) rotate(-1deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-24px)' },
        },
        shimmer: {
          '0%':      { left: '-100%' },
          '40%, 100%':{ left: '150%' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        'spin-slow': {
          from: { '--angle': '0deg' },
          to:   { '--angle': '360deg' },
        },
        'glow-pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.4' },
          '50%':       { transform: 'scale(2.5)', opacity: '0' },
        },
        'bar-grow': {
          from: { transform: 'scaleY(0)' },
          to:   { transform: 'scaleY(1)' },
        },
        'draw-path': {
          from: { strokeDashoffset: '1000' },
          to:   { strokeDashoffset: '0' },
        },
        'particle-flow': {
          '0%':   { strokeDashoffset: '200', opacity: '0.8' },
          '80%':  { opacity: '0.8' },
          '100%': { strokeDashoffset: '0', opacity: '0' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '1' },
          '50%':       { opacity: '0.4' },
        },
      },
      backgroundImage: {
        'grid-primary': `
          linear-gradient(rgba(255,200,1,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,200,1,0.04) 1px, transparent 1px)
        `,
      },
      backgroundSize: {
        grid: '48px 48px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
};
