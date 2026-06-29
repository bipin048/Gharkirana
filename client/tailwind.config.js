/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          green: '#059669',
          'green-dark': '#047857',
          'green-light': '#ecfdf5',
          'green-muted': '#d1fae5',
          yellow: '#d97706',
          'yellow-light': '#fffbeb',
          red: '#dc2626',
          'red-light': '#fef2f2',
          blue: '#2563eb',
          'blue-light': '#eff6ff',
        },
        surface: {
          DEFAULT: '#ffffff',
          muted: '#f8fafc',
          subtle: '#f1f5f9',
        },
      },
      boxShadow: {
        card: '0 1px 2px 0 rgb(0 0 0 / 0.04), 0 4px 16px -2px rgb(0 0 0 / 0.06)',
        'card-hover': '0 4px 8px -2px rgb(0 0 0 / 0.06), 0 12px 32px -4px rgb(0 0 0 / 0.1)',
        glow: '0 0 0 1px rgb(5 150 105 / 0.08), 0 8px 24px -4px rgb(5 150 105 / 0.15)',
        header: '0 1px 0 0 rgb(0 0 0 / 0.05), 0 4px 20px -4px rgb(0 0 0 / 0.08)',
        drawer: '-8px 0 40px -8px rgb(0 0 0 / 0.15)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      backgroundImage: {
        'mesh-green': 'radial-gradient(at 40% 20%, rgb(5 150 105 / 0.18) 0px, transparent 50%), radial-gradient(at 80% 0%, rgb(16 185 129 / 0.12) 0px, transparent 50%), radial-gradient(at 0% 80%, rgb(4 120 87 / 0.1) 0px, transparent 50%)',
        'home-hero': 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 40%, #a7f3d0 100%)',
        'mesh-auth': 'radial-gradient(at 20% 80%, rgb(5 150 105 / 0.2) 0px, transparent 50%), radial-gradient(at 80% 20%, rgb(37 99 235 / 0.15) 0px, transparent 50%)',
      },
    },
  },
  plugins: [],
};
