import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        tierra: '#5C3A21',
        cafe: '#8B5A3C',
        crema: '#F5E6D3',
        terracota: '#C97B5C',
        'verde-oliva': '#7A6F4E',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
