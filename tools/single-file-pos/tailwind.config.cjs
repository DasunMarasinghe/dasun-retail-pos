// Tailwind build config for the single-file POS (single-file-pos/index.html)
const path = require('path');

const shade = s => `rgb(var(--p${s}) / <alpha-value>)`;

module.exports = {
  content: [path.join(__dirname, 'index.src.html')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: Object.fromEntries([50, 100, 200, 400, 500, 600, 700, 900].map(s => [s, shade(s)])),
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'slide-up': { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pop: { '0%': { opacity: '0', transform: 'scale(.95) translateY(8px)' }, '100%': { opacity: '1', transform: 'scale(1) translateY(0)' } },
        'toast-in': { from: { opacity: '0', transform: 'translateX(24px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        grow: { from: { transform: 'scaleY(0)' }, to: { transform: 'scaleY(1)' } },
        'grow-x': { from: { transform: 'scaleX(0)' }, to: { transform: 'scaleX(1)' } },
        float: { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(24px,-24px)' } },
      },
      animation: {
        'fade-in': 'fade-in .2s ease-out',
        'slide-up': 'slide-up .35s cubic-bezier(.2,.8,.2,1) both',
        pop: 'pop .25s cubic-bezier(.2,.8,.2,1) both',
        'toast-in': 'toast-in .3s cubic-bezier(.2,.8,.2,1) both',
        grow: 'grow .7s cubic-bezier(.2,.8,.2,1) both',
        'grow-x': 'grow-x .7s cubic-bezier(.2,.8,.2,1) both',
        float: 'float 12s ease-in-out infinite',
        'float-slow': 'float 18s ease-in-out infinite reverse',
      },
    },
  },
};
