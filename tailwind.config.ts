import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'linkedin-blue': '#0077B5',
        'linkedin-dark': '#004182',
        'linkedin-bg': '#F3F2EF',
        'text-primary': '#191919',
        'text-secondary': '#666666',
        'accent-green': '#057642',
        'accent-orange': '#E16745',
        success: '#44B35C',
        error: '#CC1016',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
