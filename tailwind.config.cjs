/** Colores tomados del logo de DIO: violeta (#602AD1–#7443DE) y cian (#02BBD0). */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', '"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f5f1ff', 100: '#ece4ff', 200: '#dacbff', 300: '#bfa4fd', 400: '#9f74f8',
          500: '#844bf0', 600: '#6a35d9', 700: '#5a29bb', 800: '#4a2399', 900: '#3e1f7c', 950: '#250f53',
        },
        accent: {
          50: '#ecfeff', 100: '#cefafe', 200: '#a1f2fb', 300: '#62e5f5', 400: '#1fcfe5',
          500: '#03bfd4', 600: '#0397b0', 700: '#0a788e', 800: '#116174', 900: '#145162', 950: '#063544',
        },
        ink: { 950: '#0a0718', 900: '#110c26', 800: '#1a1336', 700: '#261c4a' },
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        'marquee-rev': { from: { transform: 'translateX(-50%)' }, to: { transform: 'translateX(0)' } },
        float: { '0%,100%': { transform: 'translate3d(0,0,0)' }, '50%': { transform: 'translate3d(0,-14px,0)' } },
        aurora: {
          '0%,100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '33%': { transform: 'translate3d(6%,-8%,0) scale(1.12)' },
          '66%': { transform: 'translate3d(-6%,6%,0) scale(.94)' },
        },
        dash: { to: { strokeDashoffset: '-40' } },
        'fade-up': { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'none' } },
        progress: { from: { transform: 'scaleX(0)' }, to: { transform: 'scaleX(1)' } },
        ping2: { '0%': { transform: 'scale(1)', opacity: '.55' }, '100%': { transform: 'scale(1.9)', opacity: '0' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'marquee-rev': 'marquee-rev 46s linear infinite',
        float: 'float 7s ease-in-out infinite',
        aurora: 'aurora 18s ease-in-out infinite',
        dash: 'dash 1.6s linear infinite',
        'fade-up': 'fade-up .6s cubic-bezier(.2,.7,.2,1) both',
        ping2: 'ping2 2.4s cubic-bezier(0,0,.2,1) infinite',
      },
    },
  },
  plugins: [],
};
