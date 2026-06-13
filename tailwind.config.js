/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: "var(--brand)",
        "brand-2": "var(--brand-2)",
        success: "var(--success)",
        warning: "var(--warning)",
        destructive: "var(--destructive)",
        "primary-foreground": "var(--primary-foreground)",
        "muted-foreground": "var(--muted-foreground)",
      },
      animation: {
        laser: "laser 2.2s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2.5s ease-in-out infinite",
        "fade-up": "fade-up 0.5s ease-out both",
        blob: "blob 18s ease-in-out infinite",
      },
      keyframes: {
        laser: {
          "0%,100%": { top: "0%", opacity: 0.2 },
          "50%": { top: "100%", opacity: 1 },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-glow": {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(168,85,247,0.4)" },
          "50%": { boxShadow: "0 0 40px 10px rgba(168,85,247,0.3)" },
        },
        "fade-up": {
          from: { opacity: 0, transform: "translateY(12px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        blob: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(40px,-30px) scale(1.1)" },
          "66%": { transform: "translate(-30px,20px) scale(0.95)" },
        },
      },
    },
  },
  plugins: [],
};
