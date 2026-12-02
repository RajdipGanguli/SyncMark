/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'sans-serif'],
        mono: ['"Geist Mono"', 'monospace'],
      },
      colors: {
        bg: {
          primary: 'var(--bg-primary)',
        },
        surface: {
          elevated: 'var(--surface-elevated)',
          base: 'var(--surface-base)',
          primary: 'var(--surface-primary)',
          'primary-subtle': 'var(--surface-primary-subtle)',
          'primary-hover': 'var(--surface-primary-hover)',
          secondary: 'var(--surface-secondary)',
          'secondary-subtle': 'var(--surface-secondary-subtle)',
          accent: 'var(--surface-accent)',
          info: 'var(--surface-info)',
          success: 'var(--surface-success)',
          light: 'var(--surface-light)',
          'light-subtle': 'var(--surface-light-subtle)',
        },
        accent: {
          primary: 'var(--accent-primary)',
          hover: 'var(--accent-hover)',
        },
        action: {
          primary: 'var(--action-primary)',
          'primary-hover': 'var(--action-primary-hover)',
          'primary-click': 'var(--action-primary-click)',
          'primary-text': 'var(--action-primary-text)',
          secondary: 'var(--action-secondary)',
          'secondary-hover': 'var(--action-secondary-hover)',
          'secondary-click': 'var(--action-secondary-click)',
        },
        border: {
          subtle: 'var(--border-subtle)',
          primary: 'var(--border-primary)',
          'primary-light': 'var(--border-primary-light)',
          'action-primary': 'var(--border-action-primary)',
          success: 'var(--border-success)',
          danger: 'var(--border-danger)',
        },
        content: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          tertiary: 'var(--text-tertiary)',
          subtle: 'var(--text-subtle)',
          info: 'var(--text-info)',
          accent: 'var(--text-accent)',
          success: 'var(--text-success)',
          warning: 'var(--text-warning)',
          danger: 'var(--text-danger)',
        },
        icon: {
          default: 'var(--icon-default)',
          secondary: 'var(--icon-secondary)',
          info: 'var(--icon-info)',
          accent: 'var(--icon-accent)',
          success: 'var(--icon-success)',
        },
      },
      ringColor: {
        'accent-primary': 'var(--accent-primary)',
        'action-primary': 'var(--action-primary)',
      },
    },
  },
  plugins: [],
};
