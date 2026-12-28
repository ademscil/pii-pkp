import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        canvas: "var(--surface-canvas)",
        surface: "var(--surface-elevated)",
        sunken: "var(--surface-sunken)",
        folio: {
          dark: "var(--surface-stage)",
          "dark-elevated": "var(--surface-stage-elevated)",
        },
        ink: {
          DEFAULT: "var(--ink-primary)",
          secondary: "var(--ink-secondary)",
          muted: "var(--ink-muted)",
          inverse: "var(--ink-inverse)",
        },
        rule: {
          DEFAULT: "var(--border-hairline)",
          strong: "var(--border-strong)",
          stage: "var(--border-stage)",
        },
        // Primary accent (Authority Royal Navy in light, luminous Sky Blue in dark)
        copper: {
          DEFAULT: "var(--accent-primary)",
          fill: "var(--accent-primary-fill)",
          hover: "var(--accent-primary-hover)",
          soft: "var(--accent-primary-soft)",
          "on-fill": "var(--accent-primary-on-fill)",
        },
        // Secondary warm accent (Trust Gold / Amber harmonizing with engineer vest & boots)
        ambertrust: {
          DEFAULT: "var(--accent-warm)",
          fill: "var(--accent-warm-fill)",
          soft: "var(--accent-warm-soft)",
        },
        steel: {
          DEFAULT: "var(--accent-steel)",
          soft: "var(--accent-steel-soft)",
        },
        status: {
          ok: "var(--status-ok)",
          "ok-soft": "var(--status-ok-soft)",
          warn: "var(--status-warn)",
          "warn-soft": "var(--status-warn-soft)",
          err: "var(--status-err)",
          "err-soft": "var(--status-err-soft)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        folio: "12px",
        plate: "20px",
      },
      boxShadow: {
        plate: "0 12px 34px -18px rgb(15 23 42 / 0.14)",
        lift: "0 22px 52px -22px rgb(15 23 42 / 0.24)",
      },
    },
  },
  plugins: [],
};

export default config;
