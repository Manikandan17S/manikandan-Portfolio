/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        bg: 'var(--bg)',
        ink: 'rgb(237 237 243 / <alpha-value>)',
        muted: 'rgb(157 157 179 / <alpha-value>)',
        line: 'var(--line)',
        a1: 'var(--a1)',
        a2: 'var(--a2)',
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
