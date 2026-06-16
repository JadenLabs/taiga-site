/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-fallback)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    // Colours pulled straight from the bot's config.toml [colors] block.
    themes: [
      {
        taiga: {
          primary: "#E7C7EF", // bot primary (lavender)
          "primary-content": "#2B2D31",
          secondary: "#F7DB69", // bot secondary (golden bean)
          "secondary-content": "#2B2D31",
          accent: "#F7B7D8", // cute pink, harmonised with primary
          "accent-content": "#2B2D31",
          neutral: "#2B2D31", // bot "invisible"
          "neutral-content": "#E7C7EF",
          "base-100": "#1a1b1e",
          "base-200": "#232428",
          "base-300": "#2B2D31",
          "base-content": "#ece8f0",
          info: "#E7C7EF",
          success: "#00D355", // bot success
          warning: "#F7DB69",
          error: "#DF0043", // bot error
          "--rounded-box": "0.75rem",
          "--rounded-btn": "0.5rem",
          "--border-btn": "1px",
        },
      },
    ],
    darkTheme: "taiga",
  },
};
