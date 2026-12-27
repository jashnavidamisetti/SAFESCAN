/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        navy: '#0F172A',
        surface: '#F8FAFC',
        safe: '#10B981',
        risky: '#F59E0B',
        scam: '#EF4444',
        accent: '#2563EB',
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        scan: 'scan 1.6s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 1.8s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        scan: {
          '0%': { top: '0%', opacity: '0.2' },
          '15%': { opacity: '1' },
          '85%': { opacity: '1' },
          '100%': { top: '98%', opacity: '0.2' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.85)', opacity: '0.8' },
          '70%': { transform: 'scale(1.45)', opacity: '0' },
          '100%': { transform: 'scale(1.45)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
