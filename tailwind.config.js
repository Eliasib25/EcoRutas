import { colors } from "./constants/colors";
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./presentation/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        light: {
          primary: colors.light.primary,
          secondary: colors.light.secondary,
          tertiary: colors.light.tertiary,
          background: colors.light.background,
          title: colors.light.title,
          subtitle: colors.light.subtitle,
          text: colors.light.text,
          icon: colors.light.icon,
        },
        dark: {
          primary: colors.dark.primary,
          secondary: colors.dark.secondary,
          tertiary: colors.dark.tertiary,
          background: colors.dark.background,
          title: colors.dark.title,
          subtitle: colors.dark.subtitle,
          text: colors.dark.text,
          icon: colors.dark.icon,
        },
      },
    },
  },
  plugins: [],
};
