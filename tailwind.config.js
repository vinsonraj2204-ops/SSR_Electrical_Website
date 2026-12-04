/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#071B35",
        blue: "#123B69",
        electric: "#FFD600",
        gold: "#D9A52E",
      },
    },
  },
  plugins: [],
};
