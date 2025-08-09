import type { Config } from 'tailwindcss'
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './remotion/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0c0d10',
        text: '#e9ecf1',
        accent: '#00ffc6'
      }
    }
  },
  plugins: [require('tailwindcss-animate')]
} satisfies Config
