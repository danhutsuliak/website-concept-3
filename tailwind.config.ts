import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        volt: {
          bg: "#070A0F",
          card: "rgba(255,255,255,0.06)",
          border: "rgba(255,255,255,0.10)",
          text: "#EAF0FF",
          muted: "rgba(234,240,255,0.72)",
          teal: "#2EF2D0",
          purple: "#8A5CFF",
        },
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(46,242,208,0.12), 0 18px 80px rgba(46,242,208,0.12)",
        glowPurple:
          "0 0 0 1px rgba(138,92,255,0.14), 0 18px 80px rgba(138,92,255,0.14)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
      },
      backgroundImage: {
        "mesh-glow":
          "radial-gradient(800px 420px at 15% 10%, rgba(46,242,208,0.18), transparent 60%), radial-gradient(700px 360px at 80% 15%, rgba(138,92,255,0.18), transparent 55%), radial-gradient(560px 420px at 50% 70%, rgba(46,242,208,0.10), transparent 60%)",
      },
    },
  },
  plugins: [],
};

export default config;

