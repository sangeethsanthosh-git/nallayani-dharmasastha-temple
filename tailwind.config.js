export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#FAF7F0',
          dark: '#EFECE6',
        },
        templebrown: {
          DEFAULT: '#4A332B',
          light: '#61443B',
          dark: '#30211C',
        },
        brassgold: {
          DEFAULT: '#F0AB1D',
          light: '#F5C255',
          dark: '#C88D10',
        },
        templestone: {
          DEFAULT: '#D1B06B',
          light: '#E2CA92',
          dark: '#B0904B',
        },
        templemaroon: {
          DEFAULT: '#6B1F1F',
          dark: '#4A1414',
          light: '#8B2E2E',
        },
        indigoaccent: {
          DEFAULT: '#3A4A78',
        },
        sandalwood: {
          DEFAULT: '#D8C3A5',
        }
      },
      fontFamily: {
        malayalam: ['"Noto Sans Malayalam"', 'sans-serif'],
      },
      boxShadow: {
        'temple': '0 10px 30px -5px rgba(74, 51, 43, 0.08)',
        'gold': '0 4px 20px rgba(240, 171, 29, 0.25)',
      }
    },
  },
  plugins: [],
}
