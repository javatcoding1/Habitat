import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Restoring Earthy Palette
        coffee: {
          DEFAULT: "#4B3621",
          light: "#6D4F33",
          dark: "#3A291A",
        },
        beige: {
          DEFAULT: "#F5F5DC",
        },
        olive: {
          DEFAULT: "#808000",
          light: "#A3A329",
          dark: "#666600",
        },
        cream: {
          DEFAULT: "#FAF9F6",
        },
        // Mapping new "Roastery" semantic names to Earthy palette
        forest: {
          DEFAULT: "#4B3621", // Maps to Coffee
          light: "#6D4F33",
          dark: "#3A291A",
        },
        gold: {
          DEFAULT: "#808000", // Maps to Olive
          light: "#A3A329",
        },
      },
      fontFamily: {
        sans: ["var(--font-lato)", "sans-serif"],
        serif: ["var(--font-playfair)", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
