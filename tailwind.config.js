/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#090A0D',
        alabaster: '#F3F3F0',
        tungsten: '#8E929B',
        amber: '#FF5A26',
        chartreuse: '#D4FF33',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        ui: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      backdropBlur: {
        glass: '24px',
      },
    },
  },
  plugins: [],
}
