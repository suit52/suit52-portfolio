/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        display: ["Segoe UI", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#0a0f14",
        panel: "#101820",
        line: "#1f2d3a",
        glow: "#5eead4",
        accent: "#38bdf8",
        warn: "#fbbf24",
      },
      animation: {
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};