import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{ts,tsx}",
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
        copper: {
          DEFAULT: "var(--accent-copper)",
          fill: "var(--accent-copper-fill)",
          hover: "var(--accent-copper-hover)",
          soft: "var(--accent-copper-soft)",
          "on-fill": "var(--accent-copper-on-fill)",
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
        plate: "4px",
        folio: "2px",
      },
      boxShadow: {
        plate: "0 18px 40px -28px color-mix(in oklab, var(--ink-primary) 26%, transparent)",
        lift: "0 24px 48px -24px color-mix(in oklab, var(--ink-primary) 34%, transparent)",
      },
    },
  },
  plugins: [],
};

export default config;
