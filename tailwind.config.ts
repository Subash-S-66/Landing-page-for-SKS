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
        background: "#060810", // Obsidian
        surface: "#0C0F1A",
        glass: "rgba(255,255,255,0.04)",
        border: "rgba(255,255,255,0.08)",
        primary: "#F8FAFC",
        muted: "#64748B",
        aurora: {
          violet: "#7C3AED",
          cyan: "#06B6D4",
          rose: "#EC4899",
        }
      },
      fontFamily: {
        clash: ['var(--font-clash)', 'sans-serif'],
        space: ['var(--font-space)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
export default config;
