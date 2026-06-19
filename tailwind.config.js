/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        'soft-black': '0 40px 120px rgba(0,0,0,0.25)',
      },
    },
  },
  plugins: [],
}

