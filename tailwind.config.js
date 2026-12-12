/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rose: {
          primary: '#E53950',
          dark: '#C5283D',
          hover: '#D42A42',
          light: '#FFF0F2',
          blush: '#FEECEE',
          soft: '#FDF2F4',
        },
        slate: {
          midnight: '#1A1D28',
          subtle: '#2D3142',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          secondary: '#FAFAFA',
          muted: '#F3F4F6',
          border: '#E5E7EB',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        script: ['Alex Brush', 'Playfair Display', 'cursive', 'serif'],
      },
      spacing: {
        '4.5': '1.125rem',
        '13': '3.25rem',
        '15': '3.75rem',
        '18': '4.5rem',
      },
      boxShadow: {
        '2xs': '0 1px 1px 0 rgba(0, 0, 0, 0.04)',
        'xs': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'card': '0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)',
        'float': '0 20px 35px -10px rgba(229, 57, 80, 0.25)',
        'modal': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      },
      dropShadow: {
        'xs': '0 1px 1px rgba(0, 0, 0, 0.05)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      borderWidth: {
        '3': '3px',
      },
      borderRadius: {
        '2xs': '0.125rem',
        'xs': '0.25rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
