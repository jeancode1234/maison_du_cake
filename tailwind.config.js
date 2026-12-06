/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{vue,js}', './app/app.vue', './app/error.vue'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF9F5',
        blush: '#E8BFC8',
        berry: '#C9788C',
        gold: '#C9A66B',
        cocoa: '#432B3A',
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
