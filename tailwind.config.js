/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#1976D2',
          dark: '#0D47A1',
        },
        secondary: {
          orange: '#FB8C00',
        },
        text: {
          dark: '#212121',
        },
        background: {
          light: '#F5F5F5',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
