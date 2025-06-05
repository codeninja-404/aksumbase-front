/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'zillow-blue': '#006AFF',
        'zillow-hover': '#0053C2',
      },
      maxWidth: {
        '8xl': '1400px',
      },
    },
  },
  plugins: [],
  future: {
    removeDeprecatedGapUtilities: true,
    purgeLayersByDefault: true,
  },
  variants: {
    extend: {
      backgroundColor: ['hover', 'focus'],
      borderColor: ['hover', 'focus'],
      textColor: ['hover', 'focus'],
    },
  },
}

