/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eefaf8",
          100: "#d3f3ee",
          500: "#14967f",
          600: "#0f7866",
          700: "#0c6052"
        }
      }
    }
  },
  plugins: []
};
