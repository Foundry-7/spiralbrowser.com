/** @type {import('tailwindcss').Config} */
// Patent Drawing world: a white drawing sheet, black ink line as the only
// structure, vermilion reserved for a missed reading.
export default {
  content: ["./src/**/*.{astro,html,js,ts,svg}"],
  theme: {
    extend: {
      colors: {
        sheet: "#FBFBF8",
        ink: "#111111",
        graphite: "#55554F",
        rule: "#C9C9C2",
        vermilion: "#D2341E",
      },
      fontFamily: {
        sans: ['"Archivo"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: {
        site: "1440px",
      },
    },
  },
  plugins: [],
};
