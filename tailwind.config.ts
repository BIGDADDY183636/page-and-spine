import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#f3ede0",
        "cream-warm": "#ece5d4",
        "cream-deep": "#e4dcc8",
        ink: "#1a1410",
        "ink-soft": "#3d3428",
        burgundy: "#6b1f1f",
        "burgundy-dark": "#4f1616",
        "burgundy-pale": "#a04040",
        forest: "#2c4a3a",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-crimson)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
