import type { Config } from "tailwindcss";

/**
 * PG App Studios design tokens.
 *
 * The Algarve coast: deep Atlantic blue-black, limestone white, and one sun
 * orange for the things you can act on. Every app brings its own accent colour
 * (src/data/appColors.json), so the studio palette stays quiet.
 */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1240px" },
    },
    extend: {
      colors: {
        ink: {
          950: "#06101A",
          900: "#0A1826",
          850: "#0E1F30",
          800: "#13283C",
          700: "#1C364F",
          600: "#2A4966",
        },
        fg: {
          DEFAULT: "#FBF7EF",
          2: "#B7C2CC",
          3: "#8FA0AE",
        },
        brand: {
          DEFAULT: "#FFB454",
          sea: "#3FB9B1",
          coral: "#FF8A5B",
          sand: "#F2CE94",
          deep: "#E2702B",
        },
        calm: {
          DEFAULT: "#9ED9D1",
          sand: "#F2CE94",
        },
      },
      fontFamily: {
        sans: ['"Hanken Grotesk Variable"', "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        display: ['"Bricolage Grotesque Variable"', '"Hanken Grotesk Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 8vw, 7rem)", { lineHeight: "0.92", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2.35rem, 5.2vw, 4.5rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(2rem, 4.2vw, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.025em" }],
        "display-sm": ["clamp(1.6rem, 3vw, 2.25rem)", { lineHeight: "1.12", letterSpacing: "-0.02em" }],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      maxWidth: {
        prose: "68ch",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      keyframes: {
        "marquee-x": { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "marquee-y": { from: { transform: "translateY(0)" }, to: { transform: "translateY(-50%)" } },
        aurora: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "33%": { transform: "translate3d(6%,-4%,0) scale(1.08)" },
          "66%": { transform: "translate3d(-5%,5%,0) scale(0.95)" },
        },
        "word-in": {
          from: { opacity: "0", transform: "translateY(0.35em)", filter: "blur(10px)" },
          to: { opacity: "1", transform: "translateY(0)", filter: "blur(0)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "spin-angle": { to: { "--angle": "360deg" } },
        shimmer: { from: { backgroundPosition: "200% 0" }, to: { backgroundPosition: "-200% 0" } },
      },
      animation: {
        "marquee-x": "marquee-x var(--marquee-duration, 48s) linear infinite",
        "marquee-y": "marquee-y var(--marquee-duration, 70s) linear infinite",
        aurora: "aurora 22s ease-in-out infinite",
        "word-in": "word-in 0.9s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-up": "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both",
        float: "float 7s ease-in-out infinite",
        "spin-angle": "spin-angle 6s linear infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
