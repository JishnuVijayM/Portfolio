/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        './index.html',
        './src/**/*.{js,jsx,ts,tsx}'
    ],
    theme: {
        extend: {
            colors: {
                // Dark-first palette
                background: {
                    DEFAULT: '#000000',
                    soft: '#0f1422',
                    muted: '#0a0e18'
                },
                foreground: {
                    DEFAULT: '#e6e9ef',
                    muted: '#b3b8c4',
                    subtle: '#9aa1af'
                },
                primary: {
                    DEFAULT: '#7c3aed',
                    50: '#f5f3ff',
                    100: '#ede9fe',
                    200: '#ddd6fe',
                    300: '#c4b5fd',
                    400: '#a78bfa',
                    500: '#8b5cf6',
                    600: '#7c3aed',
                    700: '#6d28d9',
                    800: '#5b21b6',
                    900: '#4c1d95',
                    950: '#2e1065'
                },
                accent: {
                    DEFAULT: '#06b6d4',
                    600: '#0891b2',
                    700: '#0e7490'
                },
                surface: {
                    DEFAULT: '#111827',
                    raised: '#0f172a',
                    sunken: '#0b1220',
                    border: '#1f2937'
                },
                success: '#10b981',
                warning: '#f59e0b',
                danger: '#ef4444'
            }
        }
    },
    plugins: []
}
