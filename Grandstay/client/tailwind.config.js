import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        sand: "#f7f5ef",
        espresso: "#30251f",
        coffee: "#735444",
        gold: "#d9ad63",
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        grandstay: {
          primary: "#76513e",
          secondary: "#d9ad63",
          accent: "#9b6849",
          neutral: "#30251f",
          "base-100": "#fffefa",
          "base-200": "#f7f5ef",
          "base-300": "#e9e3d8",
          info: "#668397",
          success: "#56806a",
          warning: "#d9ad63",
          error: "#bd6658",
        },
      },
    ],
  },
};
