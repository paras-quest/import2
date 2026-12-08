/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        'primary': '#FF6B6B', // warm coral
        'primary-50': '#FFF5F5', // very light coral
        'primary-100': '#FFE5E5', // light coral
        'primary-200': '#FFCCCC', // lighter coral
        'primary-500': '#FF6B6B', // base coral
        'primary-600': '#E55555', // darker coral
        'primary-700': '#CC4444', // dark coral
        'primary-foreground': '#FFFFFF', // white

        // Secondary Colors
        'secondary': '#4ECDC4', // complementary teal
        'secondary-50': '#F0FDFC', // very light teal
        'secondary-100': '#CCFBF1', // light teal
        'secondary-200': '#99F6E4', // lighter teal
        'secondary-500': '#4ECDC4', // base teal
        'secondary-600': '#3BB5AD', // darker teal
        'secondary-700': '#2D9B94', // dark teal
        'secondary-foreground': '#FFFFFF', // white

        // Accent Colors
        'accent': '#45B7D1', // trust-building blue
        'accent-50': '#F0F9FF', // very light blue
        'accent-100': '#E0F2FE', // light blue
        'accent-200': '#BAE6FD', // lighter blue
        'accent-500': '#45B7D1', // base blue
        'accent-600': '#3A9BC1', // darker blue
        'accent-700': '#2E7D9A', // dark blue
        'accent-foreground': '#FFFFFF', // white

        // Background Colors
        'background': '#FAFAFA', // warm off-white
        'surface': '#FFFFFF', // pure white
        'muted': '#F5F5F5', // light gray
        'muted-foreground': '#7F8C8D', // balanced gray

        // Text Colors
        'text-primary': '#2C3E50', // rich charcoal
        'text-secondary': '#7F8C8D', // balanced gray
        'text-muted': '#95A5A6', // light gray

        // Status Colors
        'success': '#27AE60', // natural green
        'success-50': '#F0FDF4', // very light green
        'success-100': '#DCFCE7', // light green
        'success-500': '#27AE60', // base green
        'success-foreground': '#FFFFFF', // white

        'warning': '#F39C12', // warm orange
        'warning-50': '#FFFBEB', // very light orange
        'warning-100': '#FEF3C7', // light orange
        'warning-500': '#F39C12', // base orange
        'warning-foreground': '#FFFFFF', // white

        'error': '#E74C3C', // clear red
        'error-50': '#FEF2F2', // very light red
        'error-100': '#FEE2E2', // light red
        'error-500': '#E74C3C', // base red
        'error-foreground': '#FFFFFF', // white

        // Border Colors
        'border': '#E1E8ED', // light gray border
        'border-muted': '#F1F5F9', // very light border
      },
      fontFamily: {
        'heading': ['Inter', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
        'caption': ['Inter', 'sans-serif'],
        'data': ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'sm': '0.5rem', // 8px
        'md': '1rem', // 16px
      },
      boxShadow: {
        'elevation-1': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'elevation-2': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'elevation-3': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
      animation: {
        'pulse-subtle': 'pulse 2s cubic-bezier(0.4, 0.0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 200ms cubic-bezier(0.4, 0.0, 0.2, 1)',
        'slide-up': 'slideUp 400ms cubic-bezier(0.4, 0.0, 0.2, 1)',
        'scale-in': 'scaleIn 200ms cubic-bezier(0.4, 0.0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      transitionTimingFunction: {
        'natural': 'cubic-bezier(0.4, 0.0, 0.2, 1)',
      },
      zIndex: {
        '100': '100',
        '200': '200',
        '300': '300',
        '400': '400',
        '500': '500',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('tailwindcss-animate'),
  ],
}