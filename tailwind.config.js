/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#137fec",
        "primary-hover": "#0e6ac7",
        "background-light": "#f6f7f8",
        "background-dark": "#101922",
        "surface-dark": "#182430",
        "surface-light": "#ffffff",
        "surface-hover": "#22303f",
        "eco-green": "#10b981",
        "card-dark": "#1e293b",
        "input-dark": "#0f172a",
      },
      fontFamily: {
        "display": ["Manrope", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "2xl": "1rem",
        "full": "9999px"
      },
      backgroundImage: {
        'map-pattern': "linear-gradient(to right bottom, rgba(16, 25, 34, 0.9), rgba(16, 25, 34, 0.95))",
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
