/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        oriental: ['"Gang of Three"', 'serif'],
        display: ['"Cinzel"', '"Gang of Three"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
      },
      colors: {
        indomie: {
          blue: '#1F4550',
          blueLight: '#2C5F6E',
          red: '#6A2520',
          redLight: '#8C3831',
          yellow: '#B58535',
          yellowLight: '#CF9E48',
          orange: '#8E4028',
          orangeLight: '#AC5237',
          green: '#435D4D',
          greenLight: '#597B66',
          wood: '#3A1E11',
          gold: '#D4AF37',
          parchment: '#F5EFEB',
          ink: '#111315',
        }
      },
      animation: {
        'spin-slow': 'spin 30s linear infinite',
        'float-gentle': 'float 4s ease-in-out infinite',
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
