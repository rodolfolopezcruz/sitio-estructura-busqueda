/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        // Firearms site theme: dark, professional, deep red, metallic
        firearm: {
          black: '#0a0a0a',
          dark: '#141414',
          gray: '#1a1a1a',
          'gray-light': '#2d2d2d',
          'deep-red': '#8b1538',
          'deep-red-hover': '#a01842',
          metallic: '#9ca3af',
          'metallic-bright': '#d1d5db',
          silver: '#c0c0c0',
        },
      },
      fontFamily: {
        display: ['Bebas Neue', 'Impact', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
