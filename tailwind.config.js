/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./pages/**/*.{js,ts,jsx,tsx}','./components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'lux-bg': '#fdfcf9',
        'lux-ink': '#0b0b0b',
        'lux-gold': '#d4af37',
        'lux-gold-2': '#f0c674',
        'lux-card': 'rgba(255,255,255,0.6)',
        'lux-glass': 'rgba(255,255,255,0.06)'
      },
      boxShadow: {
        'lux-soft': '0 10px 40px rgba(11,11,11,0.15)',
        'lux-neu': 'inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 30px rgba(11,11,11,0.12)'
      },
      fontFamily: { 'display': ['Playfair Display','serif'], 'ui': ['Vazirmatn','system-ui','sans-serif'] }
    }
  },
  plugins: []
}
