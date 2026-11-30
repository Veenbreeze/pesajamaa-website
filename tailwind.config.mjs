/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#34495E',
          hover: '#263746',
        },
        accent: {
          DEFAULT: '#93CBC6',
          hover: '#7FBEB6',
          soft: '#EAF5F3',
        },
        navy: '#1F2D3A',
        ink: '#16232E',
        muted: '#5D6B78',
        line: '#E3E8EC',
        surface: '#F6F8F9',
        mint: '#93CBC6',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        card: '14px',
        btn: '9px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(22, 35, 46, 0.04), 0 8px 24px rgba(22, 35, 46, 0.05)',
        panel: '0 2px 4px rgba(22, 35, 46, 0.04), 0 18px 44px rgba(22, 35, 46, 0.08)',
      },
      maxWidth: {
        container: '1180px',
      },
    },
  },
  plugins: [],
};
