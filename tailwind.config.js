/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blue: { electric: '#00BFFF' },
        purple: { neon: '#8A2BE2' },
      },
      fontFamily: {
        mono: ['"Share Tech Mono"', 'monospace'],
        sans: ['"Exo 2"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
