import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Custom colors dengan kontras tinggi
        'primary-light': '#1d4ed8', // Blue 700
        'primary-dark': '#3b82f6', // Blue 500
        'secondary-light': '#4b5563', // Gray 600
        'secondary-dark': '#d1d5db', // Gray 300
        'background-light': '#ffffff',
        'background-dark': '#111827',
        'card-light': '#f9fafb',
        'card-dark': '#1f2937',
        'border-light': '#e5e7eb',
        'border-dark': '#374151',
        'text-primary-light': '#111827',
        'text-primary-dark': '#f9fafb',
        'text-secondary-light': '#6b7280',
        'text-secondary-dark': '#d1d5db',
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
      },
      borderRadius: {
        'none': '0',
        'sm': '0.125rem',
        'DEFAULT': '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        'full': '9999px',
      },
    },
  },
  plugins: [],
}

export default config