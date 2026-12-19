/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,ts,svg}"],
  theme: {
    extend: {
      colors: {
        night: "#0B0C19",
        coal: "#12141D",
        panel: "#1B1E29",
        mist: "#EDF3F5",
        muted: "#A7B0BE",
        accent: "#2F6BFF",
        accentbright: "#8FB0FF",
        paper: "#F4F5F7",
        ink: "#15171C",
        hair: "rgba(237, 243, 245, 0.16)",
        hairlight: "rgba(11, 12, 25, 0.16)",
      },
      fontFamily: {
        display: ['"Spiral Sans"', "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: {
        site: "1440px",
      },
      borderRadius: {
        frame: "12px",
      },
    },
  },
  plugins: [],
};
