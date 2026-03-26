import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        green: {
          50:  '#E8F5EE',
          100: '#BBDECE',
          200: '#7DBFA0',
          300: '#3D9E72',
          400: '#1D6E47',  // PRIMARY BRAND GREEN
          500: '#197a4e',
          600: '#155A38',  // HOVER / PRESSED
          700: '#104830',
          800: '#0D3D26',  // DARK MODE PRIMARY
          900: '#0A3020',
          950: '#071F13',  // DARK MODE SURFACE
        },
        gold: {
          50:  '#FEF3DC',
          100: '#FDE9B4',
          200: '#FBD87A',
          400: '#D4A017',  // ACCENT (CTA BUTTONS)
          700: '#8A6200',  // TEXT ON GOLD
          900: '#5C4100',
        },
        neutral: {
          50:  '#F5F4F2',  // PAGE BACKGROUND
          100: '#ECEAE6',
          200: '#D8D5CE',
          300: '#C0BDB5',
          400: '#A8A49B',
          500: '#737069',  // MUTED TEXT
          600: '#5A5750',
          700: '#423F3A',
          800: '#2A2926',  // BODY TEXT (warm charcoal)
          900: '#1A1918',  // DARK MODE BG
          950: '#111110',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body:    ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-dm-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-2xl': ['clamp(1.75rem,5vw,3rem)',   { lineHeight: '1.1',  fontWeight: '700' }],
        'display-xl':  ['clamp(1.5rem,4vw,2.5rem)', { lineHeight: '1.15', fontWeight: '700' }],
        'display-lg':  ['clamp(1.5rem,3vw,2rem)', { lineHeight: '1.2',  fontWeight: '600' }],
        'heading-xl':  ['1.375rem',  { lineHeight: '1.25', fontWeight: '600' }],
        'heading-lg':  ['1.125rem',  { lineHeight: '1.3',  fontWeight: '600' }],
        'body-lg':     ['1rem',      { lineHeight: '1.7',  fontWeight: '400' }],
        'body-md':     ['0.875rem',  { lineHeight: '1.65', fontWeight: '400' }],
        'label-sm':    ['0.6875rem', { lineHeight: '1.4',  fontWeight: '500',
                                       letterSpacing: '0.06em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        'brand': '8px',
        'card':  '12px',
        'feat':  '16px',
      },
      animation: {
        'fade-up':    'fadeUp 0.6s cubic-bezier(0,0,0.2,1) forwards',
        'count-up':   'countUp 1.2s cubic-bezier(0.16,1,0.3,1) forwards',
        'draw-line':  'drawLine 0.8s cubic-bezier(0,0,0.2,1) forwards',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        countUp: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        drawLine: {
          from: { strokeDashoffset: '100%' },
          to:   { strokeDashoffset: '0%' },
        },
      },
      transitionTimingFunction: {
        'enter':      'cubic-bezier(0.0,0.0,0.2,1.0)',
        'exit':       'cubic-bezier(0.4,0.0,1.0,1.0)',
        'interactive':'cubic-bezier(0.4,0.0,0.2,1.0)',
        'spring':     'cubic-bezier(0.34,1.56,0.64,1.0)',
      },
    },
  },
  plugins: [],
}

export default config
