/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Bebas Neue'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        noir: "#0a0a0a",
        chalk: "#f5f5f0",
        zinc: {
          150: "#e8e8e3",
        }
      }
    },
  },
  plugins: [],
};
