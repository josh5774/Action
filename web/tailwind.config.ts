import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        action: {
          primary: "var(--action-primary)",
          background: "var(--action-background)",
          card: "var(--action-card)",
          border: "var(--action-border)",
          muted: "var(--action-muted)",
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
