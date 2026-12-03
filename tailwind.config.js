/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        bg: 'var(--bg)',
        deep: 'var(--deep)',
        card: 'var(--card)',
        raised: 'var(--raised)',
        ink: 'rgb(239 233 222 / <alpha-value>)',
        secondary: 'rgb(170 163 152 / <alpha-value>)',
        muted: 'rgb(138 132 122 / <alpha-value>)',
        line: 'var(--line)',
        accent: 'var(--accent)',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      maxWidth: {
        site: '78rem',
      },
    },
  },
  plugins: [],
};
