/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
	theme: {
		extend: {
			fontFamily: {
				sans: ['"Plus Jakarta Sans Variable"', 'system-ui', 'sans-serif'],
				display: ['"Bricolage Grotesque Variable"', '"Plus Jakarta Sans Variable"', 'sans-serif'],
				// Vietnamese-first display face for the name (clean stacked diacritics)
				vn: ['"Be Vietnam Pro"', '"Plus Jakarta Sans Variable"', 'sans-serif'],
			},
			colors: {
				// Editorial palette: cream paper + signature orange
				brand: { DEFAULT: '#f26a1b', soft: '#ff8a3d', deep: '#c94f0c' },
				cream: { DEFAULT: '#f3ebe0', 50: '#faf6f0', 100: '#f3ebe0', 200: '#e8dccb' },
				ink: { DEFAULT: '#141110', soft: '#2a2420' },
				night: { DEFAULT: '#100c0a', 50: '#1a1512', 100: '#211b17' },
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
				float: {
					'0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
					'50%': { transform: 'translate(4px, -5px) rotate(-6deg)' },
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
				'spin-slower': 'spin 22s linear infinite',
				'marquee-slow': 'marquee 60s linear infinite',
				float: 'float 3.2s ease-in-out infinite',
			},
		},
	},
	plugins: [],
}
