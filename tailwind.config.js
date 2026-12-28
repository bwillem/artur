/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx,mdx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        heading: ['var(--font-jost)', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.2em',
        title: '0.4em',
      },
      maxWidth: {
        site: '1312px',
      },
    },
  },
}
