import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        coal: { DEFAULT: '#141210', 2: '#1C1916', 3: '#26221E', line: '#36302A' },
        fire: { DEFAULT: '#F07A1F', deep: '#C85A10', soft: '#FFB36B' },
        ribbon: { DEFAULT: '#1F7AE0', deep: '#155BB0', soft: '#5BB4FF' },
        cream: '#F6F1EA',
      },
      fontFamily: { sans: ['"Manrope Variable"', 'system-ui', 'sans-serif'] },
      boxShadow: { card: '0 10px 30px -15px rgba(0,0,0,0.7)' },
    },
  },
  plugins: [],
} satisfies Config
