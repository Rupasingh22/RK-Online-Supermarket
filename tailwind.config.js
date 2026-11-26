/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          500: '#22c55e',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
        leaf: {
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
        },
        citrus: {
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
        sage: {
          50: '#f8faf8',
          100: '#eef2ee',
          200: '#dce3dc',
          300: '#b8c7b8',
          600: '#526652',
        },
        cream: {
          50: '#fdfcf9',
          100: '#faf6ee',
          200: '#f4ecd9',
        },
        ivory: '#fbf9f4'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
