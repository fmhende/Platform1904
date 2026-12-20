/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: { 950: '#07090F', 900: '#0E1322' },
        brass: { DEFAULT: '#D4AF37', light: '#E5C158' },
        maroon: { DEFAULT: '#5C1124' },
        cream: '#F4F1EA',
        mist: '#94A3B8',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
