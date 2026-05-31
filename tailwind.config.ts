import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        whatsapp: {
          green: "#25D366",
          dark: "#075E54",
          light: "#128C7E",
          blue: "#34B7F1",
          teal: "#075E54",
        },
      },
    },
  },
  plugins: [],
};
export default config;
