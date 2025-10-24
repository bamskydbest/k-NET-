/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "knet-blue": "#083b78",
        "knet-green": "#3fb07f",
      },
    },
  },
  plugins: [],
};
