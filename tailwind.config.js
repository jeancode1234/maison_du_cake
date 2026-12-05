/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{vue,js}', './app/app.vue', './app/error.vue'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF7F7',
        blush: '#EBCBD2',
        gold: '#C5A46D',
        cocoa: '#49363A',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(.2,.7,.2,1)',
      },
    },
  },
  plugins: [],
}
