/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        accent:  ['"Cormorant Garamond"', 'serif'],
      },
      colors: {
        gold:  { DEFAULT: '#C9A84C', light: '#E8C97A', dark: '#8B6914' },
        black: { DEFAULT: '#0A0A0A', soft: '#111111', card: '#161616' },
        cream: { DEFAULT: '#F5EDD8', soft: '#FAF5EC' },
      },
      animation: {
        'fade-up':   'fadeUp 0.7s ease forwards',
        'fade-in':   'fadeIn 0.5s ease forwards',
        'shimmer':   'shimmer 2s linear infinite',
        'float':     'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp:  { '0%': { opacity:'0', transform:'translateY(30px)' }, '100%': { opacity:'1', transform:'translateY(0)' } },
        fadeIn:  { '0%': { opacity:'0' }, '100%': { opacity:'1' } },
        shimmer: { '0%': { backgroundPosition:'200% 0' }, '100%': { backgroundPosition:'-200% 0' } },
        float:   { '0%,100%': { transform:'translateY(0px)' }, '50%': { transform:'translateY(-12px)' } },
      },
    },
  },
  plugins: [],
}
