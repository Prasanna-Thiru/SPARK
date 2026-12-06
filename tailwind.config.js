/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary:         "#E8390E",
          "primary-dark":  "#C42D08",
          "primary-light": "#FF5733",
          dark:            "#0D0D0D",
          "dark-2":        "#1A1A1A",
          "dark-3":        "#2A2A2A",
          light:           "#F5F5F5",
          cream:           "#FFF8F5",
          accent:          "#FF8C42",
          gray:            "#6B7280",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans:  ["Inter", "system-ui", "sans-serif"],
        stat:  ["Oswald", "sans-serif"],
      },
      backgroundImage: {
        "hero-pattern": "linear-gradient(135deg, rgba(13,13,13,0.96) 0%, rgba(26,26,26,0.92) 100%)",
      },
      animation: {
        "fade-up":    "fadeUp 0.6s ease-out forwards",
        "fade-in":    "fadeIn 0.5s ease-out forwards",
        "slide-left": "slideLeft 0.6s ease-out forwards",
        "pulse-slow": "pulse 3s cubic-bezier(0.4,0,0.6,1) infinite",
      },
      keyframes: {
        fadeUp:    { "0%": { opacity: 0, transform: "translateY(24px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
        fadeIn:    { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
        slideLeft: { "0%": { opacity: 0, transform: "translateX(24px)" }, "100%": { opacity: 1, transform: "translateX(0)" } },
      },
    },
  },
  plugins: [],
};
