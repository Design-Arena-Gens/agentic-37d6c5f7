/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        wisdom: {
          primary: '#2c3e50',
          secondary: '#3498db',
          accent: '#e74c3c',
          light: '#ecf0f1',
          dark: '#34495e',
        }
      }
    },
  },
  plugins: [],
}
