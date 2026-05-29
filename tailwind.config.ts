import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0d0010",
        surface:    "#1a0a20",
        "surface-2":"#2d1038",
        border:     "#4a1a5e",
        purple: {
          DEFAULT: "#7B2D8B",
          dark:    "#5a1e68",
          light:   "#a855c8",
          glow:    "rgba(123,45,139,0.4)",
        },
        gold: {
          DEFAULT: "#F5C300",
          dark:    "#c49a00",
          light:   "#ffe44d",
          glow:    "rgba(245,195,0,0.35)",
        },
        text: {
          primary:   "#f5eeff",
          secondary: "#c4a8d0",
          muted:     "#8b6699",
        },
      },
      fontFamily: { sans: ["var(--font-plus-jakarta)", "sans-serif"] },
      backgroundImage: {
        "magic-gradient": "linear-gradient(135deg, #7B2D8B 0%, #4a1a5e 100%)",
        "gold-gradient":  "linear-gradient(135deg, #F5C300 0%, #c49a00 100%)",
        "hero-overlay":   "linear-gradient(to bottom, rgba(13,0,16,0.5) 0%, rgba(13,0,16,0.92) 100%)",
      },
      boxShadow: {
        purple: "0 0 30px rgba(123,45,139,0.5)",
        gold:   "0 0 30px rgba(245,195,0,0.4)",
        card:   "0 4px 24px rgba(0,0,0,0.7)",
      },
      animation: {
        float:       "float 5s ease-in-out infinite",
        shimmer:     "shimmer 2s linear infinite",
        "pulse-slow":"pulse 3s cubic-bezier(0.4,0,0.6,1) infinite",
      },
      keyframes: {
        float:   { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
      },
    },
  },
  plugins: [],
};

export default config;
