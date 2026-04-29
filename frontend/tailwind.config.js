/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        nourish: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
        surface: {
          base: '#f3fcef',
          low: '#edf6ea',
          container: '#e8f0e4',
          high: '#e2ebde',
          highest: '#dce5d9',
          lowest: '#ffffff',
        },
        on: {
          surface: '#161d16',
          'surface-variant': '#3d4a3d',
        },
        outline: {
          DEFAULT: '#6d7b6c',
          variant: '#bccbb9',
        },
        teal: {
          500: '#14b8a6',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'nourish': '0px 12px 32px rgba(22, 29, 22, 0.06)',
        'nourish-lg': '0px 16px 48px rgba(22, 29, 22, 0.1)',
      },
    },
  },
  plugins: [],
}
