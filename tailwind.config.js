/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        surface: {
          dark: '#05070E',
          darkElevated: '#0A0F1C',
          darkCard: '#0E1526',
          light: '#F7F6F2',
          lightCard: '#FFFFFF',
        },
        accent: {
          DEFAULT: '#0EA5E9',
          hover: '#0284C7',
          soft: '#38BDF8',
        },
      },
      boxShadow: {
        'glass': '0 12px 40px rgba(0, 0, 0, 0.2)',
        'card-light': '0 1px 2px rgba(15, 23, 42, 0.04), 0 12px 28px -8px rgba(15, 23, 42, 0.07)',
        'card-light-hover': '0 6px 14px rgba(15, 23, 42, 0.05), 0 22px 42px -10px rgba(14, 165, 233, 0.16)',
        'card-dark': '0 8px 30px -6px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        'card-dark-hover': '0 16px 40px -8px rgba(14, 165, 233, 0.2), inset 0 1px 0 rgba(56, 189, 248, 0.22)',
      },
    },
  },
  plugins: [],
}
