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
        // 60-30-10 Color Rule
        primary: {
          DEFAULT: "#ffffff", // 60% - White backgrounds
        },
        secondary: {
          DEFAULT: "#1a1f3a", // 30% - Navy blue (starry night)
          light: "#2d3552",
          dark: "#0f172a",
        },
        accent: {
          DEFAULT: "#ff6b35", // 10% - Sunset orange
          light: "#ff8c5a",
          dark: "#e55a2b",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
