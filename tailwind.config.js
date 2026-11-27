/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        retro: {
          bg: '#FCE8DC',
          surface: '#FFFDF9',
          cocoa: '#34201F',
          mint: '#85C79E',
          blue: '#8CBED6',
          gold: '#F4C763',
          coral: '#E55B5B',
          softblue: '#D7E8F1',
          cream: '#FBE8DC',
          folder: '#F2BE56',
        }
      },
      boxShadow: {
        'retro': '4px 4px 0px #34201F',
        'retro-sm': '2.5px 2.5px 0px #34201F',
        'retro-lg': '6px 6px 0px #34201F',
      },
      fontFamily: {
        sans: ['Geist', 'Nunito', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Geist Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
