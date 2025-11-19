/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#137fec",
        "background-light": "#f6f7f8",
        "background-dark": "#101922",
        "container-light": "#ffffff",
        "container-dark": "#1a2530",
        "border-light": "#e7edf3",
        "border-dark": "#2c3a47",
        "text-primary-light": "#0d141b",
        "text-primary-dark": "#f0f2f4",
        "text-secondary-light": "#4c739a",
        "text-secondary-dark": "#a0a7b0",
        "accent-green": "#078838",
        "accent-green-dark": "#34d399",
      },
      fontFamily: {
        display: ["Lexend", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
