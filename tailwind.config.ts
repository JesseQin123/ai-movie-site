import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "PingFang SC",
          "Hiragino Sans GB",
          "Microsoft YaHei",
          "sans-serif"
        ],
        display: ["ui-sans-serif", "system-ui", "-apple-system", "sans-serif"]
      },
      colors: {
        ink: {
          DEFAULT: "#0a0a0a",
          soft: "#1a1a1a",
          muted: "#525252"
        },
        paper: "#fafafa",
        line: "#e5e5e5",
        accent: "#0033ff",
        gold: "#d4a93a",
        film: {
          bg: "#070707",
          grain: "#0d0d0d"
        }
      },
      letterSpacing: {
        tightish: "-0.02em",
        tighter2: "-0.035em"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        glow: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" }
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" }
        }
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "marquee-fast": "marquee 22s linear infinite",
        glow: "glow 3.4s ease-in-out infinite",
        floaty: "floaty 5s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
