import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ivory: "#FFF8EB", gold: "#C49A45", maroon: "#762C2C", forest: "#34513B", cream: "#F6EBD8", champagne: "#EAD9B8" },
      fontFamily: { serif: ["var(--font-serif)", "serif"], sans: ["var(--font-sans)", "sans-serif"], display: ["var(--font-display)", "var(--font-serif)", "serif"] },
    },
  },
  plugins: [],
};
export default config;
