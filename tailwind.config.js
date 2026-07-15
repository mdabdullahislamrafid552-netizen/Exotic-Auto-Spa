/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#020406',
        altBackground: '#050A0F',
        elevated: '#0B1118',
        card: '#0E1721',
        primary: '#34C6CC',
        primaryLight: '#5EDBDE',
        primaryDeep: '#1D99A0',
        mainText: '#F2F4F5',
        mutedText: '#9BA3A5',
        softBorder: 'rgba(94, 219, 222, 0.18)',
      },
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'card': '16px',
        'btn': '12px',
      },
    },
  },
  plugins: [],
}
