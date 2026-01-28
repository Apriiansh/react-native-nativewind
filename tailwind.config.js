/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.tsx",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#800000', 
        primaryDark: '#CD5C5C',
        background: '#FAFAFA',
        backgroundDark: '#121212',
        text: '#333333',
        textDark: '#ECEDEE',
        accent: '#E0E0E0',
      },
      fontFamily: {
        sans: ['Work Sans', 'sans-serif'], 
      },
    },
  },
  plugins: [],
};
