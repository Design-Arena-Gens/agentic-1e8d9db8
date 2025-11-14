import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        "case-bg": "#0a0d11",
        "case-panel": "#10131a",
        "case-accent": "#ff6b35",
        "case-secondary": "#4f46e5",
        "case-rare": "#04d9ff",
        "case-mythic": "#ff00c8"
      },
      boxShadow: {
        glow: "0 0 30px rgba(255, 107, 53, 0.35)",
        neon: "0 0 45px rgba(4, 217, 255, 0.45)"
      },
      backgroundImage: {
        "radial-fade": "radial-gradient(circle at top, rgba(79,70,229,0.45), transparent 60%)"
      }
    }
  },
  plugins: []
};

export default config;
