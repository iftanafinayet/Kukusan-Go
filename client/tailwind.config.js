/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warna Brand Kukusan-Go
        primary: "#FF8C00", // Safety Orange
        secondary: "#F3F4F6", // Soft Gray untuk Background
        kukusanBlue: "#00529B", // Warna UI (opsional)
      },
      borderRadius: {
        'kukusan': '16px', // Sesuai prompt Figma kita
      }
    },
  },
  plugins: [],
}