/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:     '#020202',
        accent: '#00D9FF',
        violet: '#9B6DFF',
        ice:    '#E8F4F8',
        dim:    '#444444',
        muted:  '#666666',
        surface:'#0a0a0a',
        border: '#1a1a1a',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        mono:    ['"DM Mono"', '"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
