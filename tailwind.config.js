/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#1D3F32',
        pine: '#245B45',
        lime: '#D9F27A',
        canvas: '#F6F7F2',
        charcoal: '#18231F',
        muted: '#68766F',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(24, 35, 31, 0.05), 0 8px 24px rgba(29, 63, 50, 0.04)',
        'card-hover': '0 4px 12px rgba(24, 35, 31, 0.07), 0 14px 32px rgba(29, 63, 50, 0.08)',
      },
    },
  },
  plugins: [],
};
