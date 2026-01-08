/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
        // add an extra-small breakpoint for better mobile-first control
        xs: "375px",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "1rem",
          md: "1.5rem",
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
