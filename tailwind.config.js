/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        body: '#050505',
        surface: '#0D0D0D',
        surface2: '#121212',
        glow: '#00FF88',
        accent: '#00C96B',
        muted: '#8A8A8A',
      },
      boxShadow: {
        glow: '0 0 45px rgba(0, 255, 136, 0.16)',
        panel: '0 24px 80px rgba(0, 0, 0, 0.28)',
      },
      backgroundImage: {
        'hero-grid': 'radial-gradient(circle at 20% 20%, rgba(0,255,136,0.14), transparent 18%), radial-gradient(circle at 80% 18%, rgba(0,201,107,0.08), transparent 16%)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        blink: {
          '0%,100%': { opacity: '0' },
          '50%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        blink: 'blink 1.2s step-end infinite',
        slideUp: 'slideUp 0.8s ease forwards',
      },
    },
  },
  plugins: [],
};
