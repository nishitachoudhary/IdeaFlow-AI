/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",           // your main HTML file
    "./src/**/*.{js,ts,jsx,tsx}" // all JS/TS/JSX/TSX files in src folder
  ],
  theme: {
    extend: {
      animation: {
        float: 'float 6s ease-in-out infinite',
        fadeInUp: 'fadeInUp 1s ease forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
