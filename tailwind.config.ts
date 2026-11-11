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
        teal: {
          950: "#041f1d",
          900: "#083531",
          800: "#0d4e48",
          700: "#136860",
          600: "#17A094",
          500: "#1ebdb0",
          400: "#34d4c7",
          300: "#6de5db",
          200: "#a8f0eb",
          100: "#d4f8f5",
          50:  "#edfcfb",
        },
        brand: {
          teal:   "#17A094",
          yellow: "#F5C42A",
          orange: "#E8673A",
          green:  "#8DC63F",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "Fira Code", "monospace"],
      },
      fontSize: {
        display: ["clamp(2.5rem, 6vw, 4.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "heading-1": ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "heading-2": ["clamp(1.5rem, 3vw, 2.5rem)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "heading-3": ["clamp(1.25rem, 2.5vw, 2rem)", { lineHeight: "1.3" }],
        "heading-4": ["clamp(1.125rem, 2vw, 1.5rem)", { lineHeight: "1.4" }],
      },
      spacing: {
        section: "clamp(3rem, 8vw, 6rem)",
      },
      maxWidth: {
        site: "1280px",
        prose: "72ch",
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.5rem",
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.06)",
        "card-hover": "0 4px 12px rgba(0,0,0,0.12), 0 16px 40px rgba(0,0,0,0.1)",
        "teal-glow": "0 0 40px rgba(23,160,148,0.4)",
      },
      backgroundImage: {
        "mesh-teal":
          "radial-gradient(ellipse at 20% 50%, rgba(23,160,148,0.20) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(245,196,42,0.08) 0%, transparent 60%), radial-gradient(ellipse at 60% 80%, rgba(141,198,63,0.08) 0%, transparent 50%)",
        "gradient-brand": "linear-gradient(135deg, #17A094 0%, #0d4e48 100%)",
        "gradient-cta":   "linear-gradient(135deg, #136860 0%, #17A094 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-in": "slideIn 0.3s ease-out",
      },
      keyframes: {
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        slideUp: { from: { opacity: "0", transform: "translateY(20px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        slideIn: { from: { opacity: "0", transform: "translateX(-10px)" }, to: { opacity: "1", transform: "translateX(0)" } },
      },
    },
  },
  plugins: [],
};

export default config;
