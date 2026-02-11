import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        base: "#07070b",
        wine: "#140a14",
        deepRed: "#8b0000",
        bloodRose: "#b11226",
        glow: "rgba(177, 18, 38, 0.4)"
      },
      fontFamily: {
        heading: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"]
      },
      letterSpacing: {
        cinematic: "0.18em"
      },
      boxShadow: {
        romantic: "0 0 40px rgba(177, 18, 38, 0.35)"
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    }
  },
  plugins: []
};

export default config;
