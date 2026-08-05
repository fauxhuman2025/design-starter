module.exports = {
  content: ['./**/*.html', './src/**/*.js'],
  theme: {
    extend: {
      colors: {
        'brand-50': 'var(--color-brand-50)',
        'brand-100': 'var(--color-brand-100)',
        'brand-200': 'var(--color-brand-200)',
        'brand-300': 'var(--color-brand-300)',
        'brand-400': 'var(--color-brand-400)',
        'brand-500': 'var(--color-brand-500)',
        'brand-600': 'var(--color-brand-600)',
        'brand-700': 'var(--color-brand-700)',
        'brand-800': 'var(--color-brand-800)',
        'brand-900': 'var(--color-brand-900)',
        'accent-500': 'var(--color-accent-500)',
        'cta': 'var(--cta)',
        'muted': 'var(--muted)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial'],
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)'
      },
      borderRadius: {
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        pill: 'var(--radius-pill)'
      }
    }
  },
  plugins: []
}
