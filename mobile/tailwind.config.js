/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,tsx,jsx}', './components/**/*.{js,ts,tsx,jsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Core Brand - Red Theme
        'cal-primary': '#E53E3E',
        'cal-secondary': '#C53030',
        'cal-accent': '#742A2A',

        // Buttons
        'cal-btn-primary': '#E53E3E',
        'cal-btn-primary-pressed': '#C53030',
        'cal-btn-secondary': '#38A169',
        'cal-btn-secondary-pressed': '#2F855A',
        'cal-btn-danger': '#E53E3E',
        'cal-btn-danger-pressed': '#C53030',

        // Interactive
        'cal-tab-active': '#E53E3E',
        'cal-tab-inactive': '#A0AEC0',
        'cal-input-focus': '#E53E3E',
        'cal-input-border': '#E2E8F0',
        'cal-toggle-active': '#E53E3E',
        'cal-toggle-inactive': '#E2E8F0',

        // Progress & Status
        'cal-progress-good': '#38A169',
        'cal-progress-warning': '#ED8936',
        'cal-progress-over': '#E53E3E',
        'cal-exercise': '#3182CE',
        'cal-water': '#4299E1',

        // Backgrounds
        'cal-bg': '#F8F9FB',
        'cal-card': '#FFFFFF',
        'cal-modal': '#FFFFFF',
        'cal-section': '#F3F4F6',
        'cal-border': '#E5E7EB',
        'cal-shadow': '#0000001A',

        // Typography
        'cal-text': '#742A2A',
        'cal-text-secondary': '#4A5568',
        'cal-text-muted': '#A0AEC0',
        'cal-text-link': '#E53E3E',
        'cal-text-success': '#38A169',
        'cal-text-warning': '#E53E3E',

        // Food categories
        'cal-protein': '#E53E3E',
        'cal-carbs': '#ED8936',
        'cal-fats': '#D69E2E',
        'cal-vegetables': '#38A169',
        'cal-fruits': '#ED64A6',
        'cal-dairy': '#4299E1',
      },
    },
  },
  plugins: [],
  experimental: {
    styledComponents: ['LinearGradient'], // 👈 ADD THIS
  },
};
