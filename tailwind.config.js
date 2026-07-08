/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#1A1A18',
          light: '#242420',
          lighter: '#33322C',
        },
        chalk: '#F0EDE4',
        forge: {
          DEFAULT: '#E8412C',
          dark: '#C43420',
        },
        steel: '#4A5A63',
        ochre: '#C9A227',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        body: ['"Work Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        widest2: '0.25em',
      },
    },
  },
  plugins: [],
}
