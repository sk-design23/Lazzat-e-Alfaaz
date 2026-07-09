/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0A0A0A',
        'canvas-alt': '#111111',
        surface: '#161616',
        'surface-alt': '#1A1A1A',
        edge: '#2A2A2A',
        ink: '#F0EBE0',
        'ink-muted': '#6B6660',
        gold: '#C9A84C',
        success: '#6FA37A',
        error: '#C1554A',
      },
      fontFamily: {
        gulzar: ['Gulzar', 'serif'],
        playfair: ['"Playfair Display"', 'serif'],
        dm: ['"DM Sans"', 'sans-serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        deva: ['"Noto Sans Devanagari"', 'sans-serif'],
        devaSerif: ['"Noto Serif Devanagari"', 'serif'],
      },
      maxWidth: {
        read: '720px',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        inkSplash: {
          '0%': { transform: 'scale(0)', opacity: '0.9' },
          '60%': { opacity: '0.5' },
          '100%': { transform: 'scale(3)', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        fadeUp: 'fadeUp 0.6s ease forwards',
        inkSplash: 'inkSplash 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
};
