/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        'primary-light': 'var(--color-primary-light)',
        'primary-dark': 'var(--color-primary-dark)',
        surface: 'var(--color-surface)',
        'surface-raised': 'var(--color-surface-raised)',
        'surface-overlay': 'var(--color-surface-overlay)',
        accent: 'var(--color-accent)',
        'accent-light': 'var(--color-accent-light)',
        'accent-dark': 'var(--color-accent-dark)',
        'accent-glow': 'var(--color-accent-glow)',
        bg: 'var(--color-bg)',
        'bg-soft': 'var(--color-bg-soft)',
        'bg-card': 'var(--color-bg-card)',
        'bg-light': 'var(--color-bg-light)',
        text: 'var(--color-text)',
        'text-muted': 'var(--color-text-muted)',
        'text-dim': 'var(--color-text-dim)',
        'text-dark': 'var(--color-text-dark)',
        'text-accent': 'var(--color-text-accent)',
        'spec-value': 'var(--color-spec-value)',
        'spec-label': 'var(--color-spec-label)',
        'spec-rule': 'var(--color-spec-rule)',
        border: 'var(--color-border)',
        'border-accent': 'var(--color-border-accent)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        full: 'var(--radius-full)',
      },
    },
  },
  plugins: [],
}
