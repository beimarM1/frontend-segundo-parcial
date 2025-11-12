/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0D0D0D",     // fondo principal
        secondary: "#1A1A1A",   // tarjetas y navbar
        accent: "#00A8FF",      // azul Figma brillante
        highlight: "#FF4D4D",   // acento coral / error
        textMain: "#E5E5E5",    // texto claro
        textMuted: "#B0B0B0",   // texto gris suave
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 20px rgba(0,168,255,0.15)",
      },
    },
  },
  plugins: [],
};
