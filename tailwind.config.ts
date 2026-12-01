import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: 'rgb(var(--bg-obsidian) / <alpha-value>)',
        charcoal: 'rgb(var(--bg-charcoal) / <alpha-value>)',
        elevated: 'rgb(var(--bg-elevated) / <alpha-value>)',
        burgundy: 'rgb(var(--bg-burgundy) / <alpha-value>)',
        crimson: 'rgb(var(--accent-crimson) / <alpha-value>)',
        'crimson-bright': 'rgb(var(--accent-crimson-bright) / <alpha-value>)',
        ivory: 'rgb(var(--text-ivory) / <alpha-value>)',
        silver: 'rgb(var(--text-silver) / <alpha-value>)',
        hairline: 'rgb(var(--border-hairline) / <alpha-value>)',
        'noir-black': '#080808',
        'noir-burgundy': '#300A12',
        'noir-crimson': '#781D2D',
        'noir-ivory': '#E9E1D5',
        'noir-silver': '#99938E',
        'noir-charcoal': '#191719',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        engraved: ['"Cinzel"', '"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        editorial: '0.24em',
        widest: '0.32em',
      },
      opacity: {
        12: '0.12',
        16: '0.16',
        18: '0.18',
        22: '0.22',
        88: '0.88',
        92: '0.92',
        98: '0.98',
      },
      backgroundImage: {
        'crimson-glow':
          'radial-gradient(circle at 50% 35%, rgba(120, 29, 45, 0.28), rgba(48, 10, 18, 0.14) 45%, transparent 72%)',
        'burgundy-veil':
          'linear-gradient(135deg, rgba(48, 10, 18, 0.72) 0%, rgba(8, 8, 8, 0.92) 100%)',
      },
      animation: {
        'slow-spin': 'spin 28s linear infinite',
        'pulse-subtle': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
