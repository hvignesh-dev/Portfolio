/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ["var(--font-body)", "Inter", "system-ui", "sans-serif"],
        heading: [
          "var(--font-heading)",
          "Space Grotesk",
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
        "theme-bg": "var(--color-bg-start)",
        "theme-surface": "var(--color-surface)",
        "theme-accent": "var(--color-accent)",
        "theme-border": "var(--color-border)",
        "theme-text": "var(--color-text-primary)",
        "theme-text-muted": "var(--color-text-secondary)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
