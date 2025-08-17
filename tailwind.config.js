
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-blue': '#1E40AF',
        'soft-gray': '#F5F5F5',
      },
    },
  },
  plugins: [],
}
