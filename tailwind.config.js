/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#131313',
        surface: '#1B1B1B',
        'surface-raised': '#222222',
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E8CC6A',
          dim: '#A88B25',
          ghost: 'rgba(212,175,55,0.08)',
          border: 'rgba(78,70,53,0.15)',
        },
        contrast: '#E2E2E2',
        muted: '#7A7A7A',
        faint: '#3A3A3A',
      },
      fontFamily: {
        display: ['Manrope', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
        wide: '0.08em',
        wider: '0.15em',
        widest: '0.25em',
      },
      backdropBlur: {
        glass: '20px',
      },
      transitionTimingFunction: {
        apple: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      },
    },
  },
  plugins: [],
}

