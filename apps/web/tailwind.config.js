/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nature: {
          950: '#1F2B22',
          900: '#2D423A',
          800: '#3E5242',
          700: '#4E634B',
          600: '#647A5E',
          500: '#7D9174',
          200: '#D3DFD1',
          100: '#E7EFE5',
        },
        sand: {
          50: '#FAF5EC',
          100: '#F3ECE1',
          200: '#EBE0CF',
          300: '#DFD0B8',
          400: '#CBB89D',
        },
        campfire: {
          DEFAULT: '#B85C3E',
          hover: '#9E4B30',
          amber: '#C98D3B',
          sunset: '#E2A83B',
          gold: '#E5B24E',
        },
        terracotta: {
          900: '#7D3422',
          700: '#A84E32',
          600: '#B85C3E',
          500: '#C86D4D',
          200: '#F3D5BE',
          100: '#F6EAD7',
        },
        olive: {
          900: '#2D3522',
          800: '#3D432B',
          700: '#4E5438',
          600: '#5B633F',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Hind Siliguri"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', '"Hind Siliguri"', 'serif'],
      },
      boxShadow: {
        'card': '0 10px 30px -6px rgba(35, 30, 26, 0.08), 0 4px 10px -2px rgba(35, 30, 26, 0.04)',
        'float': '0 20px 50px -10px rgba(35, 30, 26, 0.16), 0 8px 20px -4px rgba(35, 30, 26, 0.08)',
        'glass': '0 12px 36px -6px rgba(35, 30, 26, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.65)',
      },
    },
  },
  plugins: [],
};
