/**
 * @type {import('tailwindcss').Config}
 */

const colors = require("tailwindcss/colors");

module.exports = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./layouts/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./index.html",

    // ➕ Flowbite & Flowbite-React
    "node_modules/flowbite/**/*.{js,jsx,ts,tsx}",
    "node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    colors: {
      inherit: colors.inherit,
      current: colors.current,
      transparent: colors.transparent,
      black: colors.black,
      white: colors.white,
      slate: colors.slate,
      gray: colors.gray,
      zinc: colors.zinc,
      neutral: colors.neutral,
      stone: colors.stone,
      red: colors.red,
      orange: colors.orange,
      amber: colors.amber,
      yellow: colors.yellow,
      lime: colors.lime,
      green: colors.green,
      emerald: colors.emerald,
      teal: colors.teal,
      cyan: colors.cyan,
      sky: colors.sky,
      blue: colors.blue,
      indigo: colors.indigo,
      violet: colors.violet,
      purple: colors.purple,
      fuchsia: colors.fuchsia,
      pinkcolors: colors.pinkcolors,
      rose: colors.rose,

      km: {
        bottomNavColor: "#252525",
        green: "#079E66",
        bg: "#141414",
        borderColor: "#444242",
        iconDimColor: "#808080",
        flatlistItemSep: "#BEBEBE",
        iconHighlightColor: "white",
        fontColorDark: "#9E9D9D",
        iconColorDark: "#C4C4C4",
        fontColorLight: "#C7C7C7",
        sliderColorLight: "#323232",
        sliderColorOrange: "#F5C87F",
        sliderBAckColorOrange: "#DE9A29",
        playcolor: "#FFD664",
        trophycolor: "#F5C443",
        watchcolor: "#AB4695",
        pickWatch: "#F8A2A2",
        crosscolor: "#DF2610",
        crossQuizcolor: "#EC0D45",
        avgcolor: "#FFF0C8",
        fontColorGray: "#666666",
        greenBarColor: "#CCFFEE",
        sliderBackColor: "rgba(0,0,0,.8)",
        textBackColor: "#333333",
        eyeColor: "#787886",
        quizColor: "#E2E1E1",
        quizTExtColor: "#252525",
        grayIConColorDArk: "#505A64",
        blackColorSheet: "#2D2D32",
        gradientGreen: "#3b845c",
        gradientMIDGreen: "#1e402f",
        gradientBlack: "black",
      },
    },
  },

  plugins: [
    require("@tailwindcss/forms"),
    require("flowbite/plugin"), // ➕ Added
  ],
};
