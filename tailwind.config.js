/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#D8232A',
          redDark: '#A3171C',
          redLight: '#FCE7E8',
          cream: '#FFF8F4',
          ink: '#111111',
          graphite: '#333333',
          muted: '#6B6B6B',
          line: '#ECECEC',
          slate: '#3A3D45',
          slateDark: '#2A2C32',
          slateLight: '#EEF0F3',
          slateMuted: '#B6BAC2',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(17, 17, 17, 0.12)',
        card: '0 2px 14px -4px rgba(17, 17, 17, 0.08)',
        ring: '0 0 0 4px rgba(216, 35, 42, 0.15)',
      },
      backgroundImage: {
        'grid-subtle':
          "linear-gradient(rgba(17,17,17,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(17,17,17,0.04) 1px, transparent 1px)",
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(6%, -4%, 0) scale(1.08)' },
        },
        drift2: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(-5%, 5%, 0) scale(1.1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        drift: 'drift 22s ease-in-out infinite',
        drift2: 'drift2 28s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
