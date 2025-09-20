import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class", // enable dark mode via next-themes
  content: [
  "./src/**/*.{js,ts,jsx,tsx,mdx}",
],

  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
