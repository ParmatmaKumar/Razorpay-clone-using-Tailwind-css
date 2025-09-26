/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./*.{html,js}",
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        'deep-blue': '#0a0a2a',
        'lightBlue': '#2b84ea',
        'lightBlue500': '#4895ef',
        'grayBlue': '#2b83ea',
        'grayText': '#818597',
      },
      fontFamily: {
        mullish: ["Mulish", "sans-serif"],
      },
    },
  },
  plugins: []
}