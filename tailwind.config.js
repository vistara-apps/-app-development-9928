/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 25%, 12%)',
        accent: 'hsl(40, 95%, 55%)',
        primary: 'hsl(200, 95%, 45%)',
        surface: 'hsl(220, 25%, 18%)',
        'text-primary': 'hsl(0, 0%, 95%)',
        'text-secondary': 'hsl(0, 0%, 75%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'lg': '16px',
        'md': '8px',
        'sm': '4px',
      },
      boxShadow: {
        'card': '0 2px 8px hsla(0, 0%, 0%, 0.2)',
      }
    },
  },
  plugins: [],
}