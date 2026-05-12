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
        accent: "#0033ff"
      },
      letterSpacing: {
        tightish: "-0.02em",
        tighter2: "-0.035em"
      }
    }
  },
  plugins: []
};

export default config;
