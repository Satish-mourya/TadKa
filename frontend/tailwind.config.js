/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#1F1B16",
          light: "#2B251E",
        },
        cream: "#FBF6EE",
        chili: {
          DEFAULT: "#C8392B",
          dark: "#A52D22",
          light: "#E2604F",
        },
        turmeric: "#E8A93C",
        basil: "#3E5A45",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
      borderRadius: {
        card: "0.6rem",
      },
    },
  },
  plugins: [],
};
