/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#14181F",
          light: "#1D232E",
        },
        slate: {
          50: "#F6F7F9",
        },
        accent: {
          DEFAULT: "#3D6FE0",
          dark: "#2F58BD",
        },
        success: "#1E8E5A",
        warn: "#C77A1F",
        danger: "#D14343",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      borderRadius: {
        card: "0.5rem",
      },
    },
  },
  plugins: [],
};
