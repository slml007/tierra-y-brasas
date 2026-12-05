/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        deepBlack: '#0D0D0D',
        charcoal: '#1A1A1A',
        emberOrange: '#C8281E',
        emberHover: '#A61E16',
        emberRed: '#A61E16',
        warmPeach: '#F5C794',
        pureWhite: '#FFFFFF',
        softCream: '#F9F9F9',
        mutedText: '#BDBDBD',
      },
      fontFamily: {
        heading: ['"Fraunces"', 'Georgia', 'serif'],
        body: ['"Lora"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
