/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F4EFFF',
          100: '#E8D9FF',
          200: '#D2B8FF',
          300: '#B98DFF',
          400: '#9561F2',
          500: '#7C3AED',
          600: '#6C2BD9',
          700: '#5720B5',
          800: '#43178E',
          900: '#2F0F66',
          950: '#1D093F',
        },
        accent: {
          50: '#F4EFFF',
          100: '#E8D9FF',
          200: '#D2B8FF',
          300: '#B98DFF',
          400: '#9561F2',
          500: '#6C2BD9',
          600: '#6C2BD9',
          700: '#5720B5',
          800: '#43178E',
          900: '#2F0F66',
        },
        neutral: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#1A1A1A',
          950: '#111111',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
        'fade-in': 'fadeIn 0.6s ease-out both',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulseSlow 3s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseSlow: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      backgroundImage: {
        'hero-pattern': "radial-gradient(circle at 20% 20%, rgba(108,43,217,0.14), transparent 45%), radial-gradient(circle at 85% 15%, rgba(108,43,217,0.10), transparent 40%)",
      },
    },
  },
  plugins: [],
};
