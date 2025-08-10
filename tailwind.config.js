/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./public/index.html"
  ],
  darkMode: "class", // toggled using a 'dark' class on <html> or body
  theme: {
    extend: {
      colors: {
        grokBlue: {
          DEFAULT: "#0d6efd"
        }
      },
      fontFamily: {
        sans: ["system-ui", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};
