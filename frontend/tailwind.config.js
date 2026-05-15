/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17202a",
        line: "#d8dee6",
        brand: {
          50: "#edf7f5",
          100: "#d6ede8",
          500: "#2f9d8f",
          600: "#247f75",
          700: "#1f665f"
        },
        signal: {
          red: "#d64545",
          amber: "#b7791f",
          green: "#2f855a",
          blue: "#2b6cb0"
        }
      },
      boxShadow: {
        panel: "0 1px 2px rgba(15, 23, 42, 0.06)"
      }
    }
  },
  plugins: []
};
