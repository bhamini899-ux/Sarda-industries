/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B1B33',
          50: '#EEF1F6',
          100: '#D8DEEA',
          200: '#B2BFD6',
          300: '#8A9CC0',
          400: '#5C729E',
          500: '#3A5077',
          600: '#1F3A5F',
          700: '#162D4C',
          800: '#0E2139',
          900: '#0B1B33',
          950: '#070F1D',
        },
        canvas: '#F5F6FA',
        gold: {
          DEFAULT: '#C8973B',
          50: '#FBF4E7',
          100: '#F4E2BE',
          200: '#E9CA8C',
          300: '#DDB25A',
          400: '#C8973B',
          500: '#AC7E2C',
          600: '#8A6422',
          700: '#684B1A',
        },
        teal: {
          DEFAULT: '#188A6B',
          50: '#E7F6F1',
          100: '#C2E9DC',
          400: '#22A37F',
          500: '#188A6B',
          600: '#126E55',
          700: '#0D5240',
        },
        amber: {
          DEFAULT: '#DD8A2E',
          50: '#FDF1E3',
          100: '#FADCB3',
          400: '#E59A45',
          500: '#DD8A2E',
          600: '#B66E20',
        },
        danger: {
          DEFAULT: '#D64545',
          50: '#FCEAEA',
          400: '#E06464',
          500: '#D64545',
          600: '#B23434',
        },
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,27,51,0.04), 0 8px 24px -8px rgba(11,27,51,0.10)',
        cardHover: '0 1px 2px rgba(11,27,51,0.06), 0 16px 32px -12px rgba(11,27,51,0.16)',
        glow: '0 0 0 1px rgba(200,151,59,0.35), 0 8px 24px -8px rgba(200,151,59,0.25)',
      },
      backgroundImage: {
        'mesh-navy': 'radial-gradient(60% 80% at 15% 0%, rgba(200,151,59,0.10) 0%, rgba(11,27,51,0) 60%), radial-gradient(50% 60% at 90% 10%, rgba(24,138,107,0.10) 0%, rgba(11,27,51,0) 60%)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
}
