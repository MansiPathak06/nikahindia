/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./**/*.{js,jsx,ts,tsx}",  // Scans ALL JS/JSX files
    "./components/**/*.{js,jsx}",
    "./pages/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}"
  ],
  theme: { extend: {} },
  plugins: [],
}
