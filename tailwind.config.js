/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.5rem", screens: { "2xl": "1240px" } },
    extend: {
      fontFamily: { sans: ["Montserrat", "system-ui", "sans-serif"] },
      colors: {
        brand: {
          50: "#eef5ff",
          100: "#d9e8ff",
          300: "#7fb5ff",
          400: "#4f95ff",
          500: "#1f6fff",
          600: "#1557e6",
          700: "#1043b8",
          800: "#0d348c",
          900: "#0a2766",
          950: "#071a47",
        },
        navy: "#0e1a33",
        cyan: { 300: "#67e8f9", 400: "#22d3ee" },
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(127,181,255,.18), 0 30px 80px -30px rgba(31,111,255,.65)",
      },
      keyframes: {
        orbit: { to: { transform: "rotate(360deg)" } },
        pulseRing: { "0%": { transform: "scale(.9)", opacity: ".7" }, "100%": { transform: "scale(1.6)", opacity: "0" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
      animation: {
        orbit: "orbit 18s linear infinite",
        "pulse-ring": "pulseRing 2.4s ease-out infinite",
        marquee: "marquee 45s linear infinite",
      },
    },
  },
  plugins: [],
};
