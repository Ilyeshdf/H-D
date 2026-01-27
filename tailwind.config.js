/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#00D9FF',
                    50: '#E6F9FF',
                    100: '#CCF4FF',
                    200: '#99E9FF',
                    300: '#66DEFF',
                    400: '#33D3FF',
                    500: '#00D9FF',
                    600: '#00ACC7',
                    700: '#00808F',
                    800: '#005357',
                    900: '#00272D',
                },
                secondary: {
                    DEFAULT: '#B026FF',
                    50: '#F5E6FF',
                    100: '#EBCCFF',
                    200: '#D699FF',
                    300: '#C266FF',
                    400: '#AD33FF',
                    500: '#B026FF',
                    600: '#8C1FCC',
                    700: '#681799',
                    800: '#451066',
                    900: '#210833',
                },
                accent: {
                    DEFAULT: '#00FF88',
                    50: '#E6FFF5',
                    100: '#CCFFEB',
                    200: '#99FFD6',
                    300: '#66FFC2',
                    400: '#33FFAD',
                    500: '#00FF88',
                    600: '#00CC6D',
                    700: '#009952',
                    800: '#006636',
                    900: '#00331B',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'monospace'],
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'glow': 'glow 2s ease-in-out infinite alternate',
                'shimmer': 'shimmer 2.5s infinite',
                'slide-down': 'slideDown 0.6s ease-out',
                'fade-in': 'fadeIn 0.5s ease-in',
                'fade-in-up': 'fadeInUp 0.8s ease forwards',
                'bounce-slow': 'bounce 2s infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0) scale(1)' },
                    '50%': { transform: 'translateY(-20px) scale(1.05)' },
                },
                glow: {
                    'from': { textShadow: '0 0 20px rgba(139, 92, 246, 0.4)' },
                    'to': { textShadow: '0 0 40px rgba(139, 92, 246, 0.8), 0 0 60px rgba(139, 92, 246, 0.6)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                slideDown: {
                    'from': { transform: 'translateY(-100%)', opacity: '0' },
                    'to': { transform: 'translateY(0)', opacity: '1' },
                },
                fadeIn: {
                    'from': { opacity: '0' },
                    'to': { opacity: '1' },
                },
                fadeInUp: {
                    'from': { opacity: '0', transform: 'translateY(30px)' },
                    'to': { opacity: '1', transform: 'translateY(0)' },
                },
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
            },
            backdropBlur: {
                xs: '2px',
            },
        },
    },
    plugins: [],
}
