/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Outfit", "sans-serif"],
        display: ["Syne", "sans-serif"],
        number: ["Antonio", "sans-serif"],
      },
      colors: {
        dark: {
          DEFAULT: "#050A1F", // Deep Night Blue (High-end dark background)
          100: "#0A1128",
          200: "#141E3C",
          300: "#1E2E4D",
        },
        primary: {
          DEFAULT: "#FFB800", // Sunset Gold (from graduation hoods)
          glow: "#FFD700",
        },
        accent: {
          DEFAULT: "#00A896", // Teal (from graduation hoods)
          glow: "#2DD4BF",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow":
          "conic-gradient(from 180deg at 50% 50%, #050A1F 0deg, #336699 120deg, #D4AF37 240deg, #050A1F 360deg)",
      },
      animation: {
        "spin-slow": "spin 20s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
};
