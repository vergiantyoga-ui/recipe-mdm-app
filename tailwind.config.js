/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        canvas: "#F7F8FA",
        surface: "#FFFFFF",
        ink: {
          900: "#14171F",
          700: "#333947",
          500: "#5B6270",
          400: "#8A909D",
          300: "#C1C5CC",
          200: "#E4E6EA",
          100: "#EFF1F3",
        },
        brand: {
          50: "#EEF1FF",
          100: "#DFE4FF",
          400: "#7C86F0",
          500: "#5B62E8",
          600: "#4B4FD6",
          700: "#3C3FB0",
        },
        module: {
          equipment: "#3B6FE0",
          parameter: "#8B5CF6",
          process: "#D97706",
          machine: "#0F9D78",
          loss: "#E1487E",
        },
      },
      boxShadow: {
        card: "0 1px 2px 0 rgba(20, 23, 31, 0.04), 0 1px 1px 0 rgba(20,23,31,0.03)",
        popover: "0 12px 24px -8px rgba(20, 23, 31, 0.18), 0 4px 8px -4px rgba(20,23,31,0.08)",
        focus: "0 0 0 3px rgba(91, 98, 232, 0.25)",
      },
      borderRadius: {
        xl2: "14px",
      },
      keyframes: {
        "fade-in": { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
        "slide-up": { "0%": { opacity: 0, transform: "translateY(6px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
        "slide-in-right": { "0%": { transform: "translateX(16px)", opacity: 0 }, "100%": { transform: "translateX(0)", opacity: 1 } },
      },
      animation: {
        "fade-in": "fade-in 0.15s ease-out",
        "slide-up": "slide-up 0.18s ease-out",
        "slide-in-right": "slide-in-right 0.22s cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
