/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Noto Sans SC', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Noto Serif SC', 'ui-serif', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography'), require('daisyui')],
  daisyui: {
    themes: [
      {
        jianghu: {
          primary: '#9A3412',
          secondary: '#B45309',
          accent: '#7C2D12',
          neutral: '#1F1A17',
          'base-100': '#F7F1E3',
          'base-200': '#EFE3C8',
          'base-300': '#D6C7A1',
          'base-content': '#1F1A17',
          info: '#2563EB',
          success: '#15803D',
          warning: '#B45309',
          error: '#991B1B',
        },
      },
    ],
    darkTheme: 'jianghu',
    logs: false,
  },
};
