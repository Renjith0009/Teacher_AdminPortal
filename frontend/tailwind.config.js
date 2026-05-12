/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#c21d31',
          light: '#e6b8c0',
          dark: '#8c1421',
        },
        secondary: '#1e293b',
        accent: '#f59e0b',
      }
    },
  },
  plugins: [],
}
