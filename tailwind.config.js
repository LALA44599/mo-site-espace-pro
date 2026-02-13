/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./index.tsx",
    "./App.tsx",
    "./constants.tsx",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./i18n/**/*.{js,ts,jsx,tsx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
    "./services/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          teal: '#49C5B1',
          blue: '#00529B',
          white: '#FFFFFF',
          black: '#000000',
          red: '#DC2626',
          gray: '#6B7A90',
          'light-gray': '#E5E7EB',
          'blue-50': 'rgba(0, 82, 155, 0.5)',
          'teal-50': 'rgba(73, 197, 177, 0.5)',
          'gray-50': 'rgba(107, 122, 144, 0.5)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    }
  },
  plugins: [],
}
