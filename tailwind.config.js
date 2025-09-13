/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(200, 95%, 45%)",
        accent: "hsl(40, 95%, 55%)",
        bg: "hsl(220, 25%, 12%)",
        surface: "hsl(220, 25%, 18%)",
        textPrimary: "hsl(0, 0%, 95%)",
        textSecondary: "hsl(0, 0%, 75%)",
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      boxShadow: {
        'card': '0 2px 8px hsla(0, 0%, 0%, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}