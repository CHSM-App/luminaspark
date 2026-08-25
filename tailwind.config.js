/**
 * Tailwind reads every value from src/styles/tokens.css. Adding a raw hex or
 * a raw px value here (or in a component) breaks the single-source-of-truth
 * rule — extend the token file instead.
 *
 * @type {import('tailwindcss').Config}
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: 'var(--navy)',
          900: 'var(--navy-900)',
          700: 'var(--navy-700)',
          300: 'var(--navy-300)',
          200: 'var(--navy-200)',
          100: 'var(--navy-100)',
          50: 'var(--navy-50)',
        },
        gold: {
          DEFAULT: 'var(--gold)',
          400: 'var(--gold-400)',
          100: 'var(--gold-100)',
          50: 'var(--gold-50)',
          ink: 'var(--gold-ink)',
        },
        cream: { DEFAULT: 'var(--cream)', deep: 'var(--cream-deep)', veil: 'var(--cream-veil)' },
        board: { DEFAULT: 'var(--board)', deep: 'var(--board-deep)' },
        chalk: { DEFAULT: 'var(--chalk)', dim: 'var(--chalk-dim)', soft: 'var(--chalk-soft)' },
        wood: 'var(--wood)',
        line: 'var(--line)',
        ink: {
          DEFAULT: 'var(--ink)',
          soft: 'var(--ink-soft)',
          mute: 'var(--ink-mute)',
        },
        danger: 'var(--danger)',
        ok: 'var(--ok)',
      },
      fontFamily: {
        display: 'var(--font-display)',
        body: 'var(--font-body)',
      },
      fontSize: {
        xs: ['var(--text-xs)', { lineHeight: 'var(--leading-snug)' }],
        sm: ['var(--text-sm)', { lineHeight: 'var(--leading-body)' }],
        base: ['var(--text-base)', { lineHeight: 'var(--leading-body)' }],
        lg: ['var(--text-lg)', { lineHeight: 'var(--leading-body)' }],
        xl: ['var(--text-xl)', { lineHeight: 'var(--leading-snug)' }],
        '2xl': ['var(--text-2xl)', { lineHeight: 'var(--leading-snug)' }],
        '3xl': ['var(--text-3xl)', { lineHeight: 'var(--leading-tight)' }],
        '4xl': ['var(--text-4xl)', { lineHeight: 'var(--leading-tight)' }],
        '5xl': ['var(--text-5xl)', { lineHeight: 'var(--leading-tight)' }],
        input: ['var(--text-input)', { lineHeight: 'var(--leading-body)' }],
      },
      spacing: {
        1: 'var(--space-1)',
        2: 'var(--space-2)',
        3: 'var(--space-3)',
        4: 'var(--space-4)',
        6: 'var(--space-6)',
        8: 'var(--space-8)',
        12: 'var(--space-12)',
        16: 'var(--space-16)',
        24: 'var(--space-24)',
        32: 'var(--space-32)',
        tap: 'var(--tap)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        DEFAULT: 'var(--radius)',
        lg: 'var(--radius-lg)',
        full: 'var(--radius-full)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        lift: 'var(--shadow-lift)',
      },
      maxWidth: {
        shell: 'var(--shell)',
        measure: 'var(--measure)',
      },
      transitionTimingFunction: { brand: 'var(--ease)' },
      transitionDuration: {
        fast: 'var(--dur-fast)',
        DEFAULT: 'var(--dur)',
        slow: 'var(--dur-slow)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(1rem)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: { 'fade-up': 'fade-up var(--dur-slow) var(--ease) both' },
    },
  },
  plugins: [],
}
