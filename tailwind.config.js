/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "ui-sans-serif", "system-ui"],
      },
      colors: {
        ink: "#030303",
        pearl: "#f8f8f8",
        chrome: "#b9b9b9",
        graphite: "#151515",
      },
      boxShadow: {
        glow: "0 0 60px rgba(255,255,255,0.16)",
        "inner-glow": "inset 0 1px 0 rgba(255,255,255,0.18)",
      },
    },
  },
  plugins: [],
};
