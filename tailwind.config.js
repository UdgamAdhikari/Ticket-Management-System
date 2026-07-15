/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Semantic surface + text tokens, driven by CSS variables so they
        // flip automatically between the light and dark themes. Every screen
        // reads from these instead of hard-coded slate shades, which keeps the
        // whole app consistent in both modes.
        canvas: "rgb(var(--color-canvas) / <alpha-value>)",
        surface: {
          DEFAULT: "rgb(var(--color-surface) / <alpha-value>)",
          2: "rgb(var(--color-surface-2) / <alpha-value>)",
        },
        line: "rgb(var(--color-line) / <alpha-value>)",
        fg: {
          DEFAULT: "rgb(var(--color-fg) / <alpha-value>)",
          muted: "rgb(var(--color-fg-muted) / <alpha-value>)",
          subtle: "rgb(var(--color-fg-subtle) / <alpha-value>)",
        },
        // Azure / Royal blue — the brand accent, full 50→950 scale so both
        // themes have the right shade to reach for.
        brand: {
          50: "#eff5ff",
          100: "#dbe7fe",
          200: "#bfd3fe",
          300: "#93b4fd",
          400: "#6090fa",
          500: "#3b6ef6",
          600: "#2f5ae0",
          700: "#2848b4",
          800: "#24408f",
          900: "#223a73",
          950: "#182446",
        },
      },
      boxShadow: {
        // Soft depth for cards in light mode; in dark mode we lean on borders
        // and a faint brand glow instead (shadows read poorly on dark).
        card: "0 1px 2px 0 rgb(15 23 42 / 0.04), 0 4px 12px -4px rgb(15 23 42 / 0.08)",
        glow: "0 0 0 1px rgb(59 110 246 / 0.15), 0 8px 30px -12px rgb(59 110 246 / 0.35)",
      },
    },
  },
  plugins: [],
};
