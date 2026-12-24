/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Gene - Dec, 24, 2026: fill in missing ocean, jungle, and coral shades used across views
      /*
      colors: {
        ocean: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        jungle: {
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },
        coral: {
          500: '#f97316',
          600: '#ea580c',
        }
      }
      */
      // Gene - Dec, 24, 2026: lagoon blue, emerald river, sunset coral-rose, warm sand palette, and serif display font
      /*
      colors: {
        ocean: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        jungle: {
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },
        coral: {
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
        }
      }
      */
      // Gene - Dec, 24, 2026: use Apple SF / Inter for UI body and Raleway for sleek display headings
      /*
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      */
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Raleway', '-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ocean: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#0c4a5e',
          950: '#063240',
        },
        jungle: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          950: '#022c22',
        },
        coral: {
          50: '#fff1f0',
          100: '#ffe1de',
          200: '#ffc4be',
          300: '#ffa096',
          400: '#fb7b6e',
          500: '#f26257',
          600: '#df4a40',
          700: '#bd362e',
        },
        sand: {
          50: '#fbfaf7',
          100: '#f5f1e8',
          200: '#ebe4d6',
          300: '#dcd2be',
        },
      }
    },
  },
  plugins: [],
}
