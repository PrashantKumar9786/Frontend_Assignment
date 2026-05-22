module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Inter'", "sans-serif"], // or "'Plus Jakarta Sans'"
      },
      colors: {
        "legal-blue": "#2266E2",
        "legal-orange": "#F7802A",
        "legal-dark": "#27213C",
        // Add more custom colors if needed
      },
    },
  },
  plugins: [],
};
