/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        warm: {
          50: '#FAF9F6',
          100: '#FAFAF7', // Soft white background
          200: '#F5EFE6', // Warm beige accent light
          300: '#E8DCCB', // Warm beige accent mid
          400: '#DFD3C3', // Warm beige accent hover
          500: '#D9A05B', // Warm amber / bronze primary
          600: '#B87A38',
          700: '#8C5724',
          800: '#5F3915',
          900: '#3D220A',
        },
        surface: {
          bg: '#FAFAF7',
          card: '#FFFFFF',
          border: '#EBE5DC',
          hover: '#F7F3EC',
          muted: '#F5EFE6',
        },
        executive: {
          dark: '#1C1917',
          sub: '#44403C',
          muted: '#78716C',
          light: '#A8A29E',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'warm-sm': '0 2px 8px -2px rgba(44, 38, 30, 0.04)',
        'warm-md': '0 4px 20px -4px rgba(44, 38, 30, 0.06), 0 2px 6px -2px rgba(44, 38, 30, 0.04)',
        'warm-lg': '0 12px 32px -8px rgba(44, 38, 30, 0.08), 0 4px 12px -2px rgba(44, 38, 30, 0.03)',
        'warm-hover': '0 16px 36px -8px rgba(44, 38, 30, 0.1), 0 6px 16px -2px rgba(44, 38, 30, 0.05)',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '20px',
      }
    },
  },
  plugins: [],
}
