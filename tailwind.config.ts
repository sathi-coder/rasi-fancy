import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF7F2",
        surface: "#FFFFFF",
        borderSoft: "#EFEAE1",
        gold: "#C5A059",
        plum: "#4A1C2F",
        charcoal: "#22201E",
        warmGray: "#6E675F",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(34, 32, 30, 0.06)",
        card: "0 20px 40px -15px rgba(74, 28, 47, 0.08)",
      },
    },
  },
  plugins: [],
} satisfies Config;
