import type { Config } from "tailwindcss";
import { brandColors, withAlpha } from "./lib/brandColors";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pfs: {
          primary: brandColors.blue,
          "primary-light": brandColors.darkBlue,
          "primary-dark": brandColors.navy,
          orange: brandColors.orange,
          "orange-dark": brandColors.darkOrange,
          "orange-text": brandColors.orangeText,
          red: brandColors.red,
          "red-dark": brandColors.darkRed,
          accent: brandColors.darkBlue,
          "accent-2": brandColors.darkOrange,
          surface: {
            dark: brandColors.darkBackground,
            mid: brandColors.darkSurface,
            light: brandColors.softBackground,
            white: brandColors.background,
          },
          text: {
            primary: brandColors.darkText,
            secondary: brandColors.darkMutedText,
            dark: brandColors.bodyText,
            muted: brandColors.mutedText,
          },
          border: {
            dark: withAlpha(brandColors.darkBlue, 0.28),
            light: brandColors.border,
          },
          success: brandColors.success,
          "success-dark": brandColors.successDark,
          error: brandColors.error,
          "error-dark": brandColors.errorDark,
        },
      },
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      animation: {
        "gradient-shift": "gradientShift 8s ease infinite",
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "marquee": "marquee 30s linear infinite",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "none" },
          "50%": { boxShadow: "none" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      backgroundSize: {
        "300%": "300%",
      },
      screens: {
        xs: "375px",
      },
    },
  },
  plugins: [],
};

export default config;
