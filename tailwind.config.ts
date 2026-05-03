// Last modified: 2026-05-03 20:05 IST

import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0f172a", muted: "#334155", soft: "#64748b" },
        slate: {
          stroke: "#e2e8f0",
          panel: "#f8fafc",
        },
        brand: {
          DEFAULT: "#0b3d91",
          light: "#1d4ed8",
          glow: "#38bdf8",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-geist-sans)",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "sans-serif",
        ],
      },
      boxShadow: {
        card:
          "0 4px 24px rgb(15 23 42 / 0.06), 0 1px 0 rgb(15 23 42 / 0.04)",
        lift: "0 24px 60px rgb(15 23 42 / 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
