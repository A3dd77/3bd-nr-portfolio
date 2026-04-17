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
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: "var(--surface)",
        accent: "var(--accent)",
      },
      borderColor: {
        surface: "var(--surface-border)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-tajawal)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
