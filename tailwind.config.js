
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#176B45",
          dark: "#145A3A",
          mid: "#2E8B57",
          light: "#EAF4EC",
          soft: "#F4F8F3",
          accent: "#A7C957",
          border: "#DCE8DD",
        },
      },
    },
  },

  plugins: [],
};
