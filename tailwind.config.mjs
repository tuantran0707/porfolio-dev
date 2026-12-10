/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
	theme: {
		extend: {
			fontFamily: {
				sans: ['"Plus Jakarta Sans Variable"', 'system-ui', 'sans-serif'],
			},
			keyframes: {
				marquee: {
					from: { transform: 'translateX(0)' },
					// Each copy shifts by its own width + the 1rem gap between copies.
					to: { transform: 'translateX(calc(-100% - 1rem))' },
				},
				'scroll-hint': {
					'0%': { opacity: '0', transform: 'translateY(-4px)' },
					'40%': { opacity: '1' },
					'80%, 100%': { opacity: '0', transform: 'translateY(10px)' },
				},
				blink: {
					'0%, 49%': { opacity: '1' },
					'50%, 100%': { opacity: '0' },
				},
			},
			animation: {
				marquee: 'marquee 40s linear infinite',
				'scroll-hint': 'scroll-hint 1.8s ease-in-out infinite',
				blink: 'blink 1s step-end infinite',
				'spin-slow': 'spin 6s linear infinite',
			},
		},
	},
	plugins: [],
}
