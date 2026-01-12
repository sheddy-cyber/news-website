/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "primary-brown": "#3e2723",
        "medium-brown": "#5d4037",
        "light-brown": "#8d6e63",
        cream: "#f5f1e8",
        "off-white": "#faf8f3",
        "dark-text": "#2c1810",
        "border-color": "#d7ccc8",
      },
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
        sans: ["Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
