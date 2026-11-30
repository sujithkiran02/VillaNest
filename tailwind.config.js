/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#f26a1b',
          'orange-hover': '#e0590a',
          dark: '#161a1d',
          darker: '#111315',
          light: '#f5f5f2',
          sand: '#ecece8',
          card: '#ffffff',
          terracotta: '#b84c10',
          muted: '#687076',
          border: '#e4e4df'
        }
      },
      fontFamily: {
        serif: ['Fraunces', 'serif'],
        sans: ['Manrope', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.5rem',
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(0, 0, 0, 0.08)',
        'float': '0 20px 40px -15px rgba(0, 0, 0, 0.12)',
        'glow': '0 0 25px rgba(242, 106, 27, 0.25)',
      }
    },
  },
  plugins: [],
}
