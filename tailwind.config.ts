import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-zen)', 'sans-serif'],
      },
      colors: {
        cream: {
          50:  '#FFFDF7',
          100: '#FFF8E8',
          200: '#FFF0C8',
        },
        sage: {
          400: '#7BAF7B',
          500: '#5A9A5A',
          600: '#3D7A3D',
        },
        peach: {
          100: '#FFE8D6',
          400: '#F4956A',
          500: '#E8724A',
        },
        sky: {
          100: '#E0F0FF',
          400: '#5BA8E0',
          500: '#3A8FCC',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.35s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pulseSoft: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.6' } },
      },
    },
  },
  plugins: [],
}
export default config
