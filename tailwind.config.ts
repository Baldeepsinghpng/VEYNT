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
        warm: {
          50: "#FAF9F5", // primary ivory background
          100: "#F3F1EB", // subtle card surface / panel background
          200: "#ECE8DE", // muted contrast / hover state
          300: "#DDD8CC", // active borders / divider
          white: "#FFFFFF",
        },
        charcoal: {
          950: "#0D0D0C", // rich deep black
          900: "#181816", // primary headings & body text
          800: "#2B2A27", // secondary headings
          700: "#44423E", // medium-high contrast body
          600: "#63605A", // secondary body & subtitles
          500: "#827E77", // muted labels & metadata
          400: "#A39F97", // placeholders & icons
          300: "#C6C2B9", // subtle borders
          200: "#DCD8CE", // card borders
          100: "#EAE6DD", // light dividers
        },
        brand: {
          orange: "#FF4F00", // restrained electric orange accent
          "orange-hover": "#E54500",
          "orange-soft": "#FFF0E8", // subtle tint for pill badges
          "orange-border": "#FFD3BF",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        serif: ["var(--font-serif)", "Georgia", "Cambria", "serif"],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      boxShadow: {
        subtle: "0 1px 2px 0 rgba(24, 24, 22, 0.04)",
        card: "0 1px 3px 0 rgba(24, 24, 22, 0.05), 0 1px 2px -1px rgba(24, 24, 22, 0.05)",
        float: "0 10px 30px -10px rgba(24, 24, 22, 0.08)",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
      },
    },
  },
  plugins: [],
};

export default config;
