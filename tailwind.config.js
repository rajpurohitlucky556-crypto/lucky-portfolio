/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#0d0f12',
          900: '#121418',
          800: '#1a1d23',
          700: '#23272f',
          600: '#2e333d',
        },
        offwhite: {
          DEFAULT: '#e8e6e1',
          dim: '#a3a1a0',
          faint: '#6f6d6c',
        },
        accent: {
          DEFAULT: '#10b981',
          bright: '#34d399',
          dark: '#059669',
          soft: 'rgba(16, 185, 129, 0.1)',
        },
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
