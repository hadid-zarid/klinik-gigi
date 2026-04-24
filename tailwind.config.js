/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#0A2342',
        accent: '#00C9A7',
        warm: '#F5EFE6',
        text: '#1A1A2E',
        success: '#22C55E',
        darkBg: '#0D1117',
        darkCard: '#161B22',
        darkText: '#E6EDF3',
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
