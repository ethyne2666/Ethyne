/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#05070c",
        ink: "#f5f7fb",
        muted: "#9aa4b2",
        line: "rgba(255,255,255,0.12)",
        panel: "rgba(9,12,20,0.78)",
        brand: "#d7b46a",
        accent: "#dfe8ff",
      },
      fontFamily: {
        sans: ["Space Grotesk", "sans-serif"],
        body: ["Manrope", "sans-serif"],
      },
      backgroundImage: {
        "star-field":
          "radial-gradient(circle at top, rgba(215,180,106,0.14), transparent 30%), radial-gradient(circle at 20% 20%, rgba(100,130,255,0.12), transparent 35%), linear-gradient(180deg, #04050a 0%, #05070c 35%, #0a1120 100%)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 30px 80px rgba(0,0,0,0.45)",
      },
    },
  },
  plugins: [],
};

