/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        primary: {
          50: "#FFF0EB",
          100: "#FFDFD1",
          200: "#FFBCA3",
          300: "#FF9A75",
          400: "#FF7847",
          500: "#FF6B35",
          600: "#E65220",
          700: "#B33E19",
          800: "#802A11",
          900: "#4D160A",
        },
        accent: {
          50: "#E8EDF5",
          100: "#D0D9EC",
          200: "#A2B4D9",
          300: "#738EC7",
          400: "#4569B4",
          500: "#1A365D",
          600: "#142A4A",
          700: "#0F1F38",
          800: "#0A1525",
          900: "#050A13",
        },
        cream: {
          50: "#FDFCFB",
          100: "#FBF9F7",
          200: "#F7F3E9",
          300: "#F3EDDB",
          400: "#EFE7CD",
          500: "#EBE1BF",
        },
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-subtle': 'bounceSubtle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
    },
  },
  plugins: [],
};
