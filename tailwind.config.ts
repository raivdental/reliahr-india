import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#16222F",
        "navy-2": "#1F3140",
        gold: "#E6A53D",
        "gold-dark": "#C2872A",
        emerald: "#16936A",
        cream: "#FBF8F2",
        "cream-2": "#F3EDE2",
      },
    },
  },
  plugins: [],
};
export default config;
