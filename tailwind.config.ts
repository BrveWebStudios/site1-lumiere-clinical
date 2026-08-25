import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B2B29",
        body: "#3F5654",
        muted: "#6B827E",
        bg: "#FBFCFB",
        surface: "#FFFFFF",
        surface2: "#F2F6F5",
        line: "#E1E8E6",
        primary: "#0F6B5C",
        primarydark: "#0A4A40",
        accent: "#C9A24B",
      },
      fontFamily: {
        head: ["var(--font-manrope)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      maxWidth: {
        content: "1180px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,43,41,.04), 0 12px 32px -16px rgba(11,43,41,.16)",
      },
      borderRadius: {
        xl2: "14px",
      },
    },
  },
  plugins: [],
};
export default config;
