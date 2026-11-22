/**
 * PesaJamaa brand tokens live here — change these in ONE place.
 * The brand has exactly two logo colours: mint teal (#93CBC6) and dark
 * slate (#34495E). The palette uses those two directly:
 *   - PRIMARY = the logo's dark slate (buttons/links; reads with white text)
 *   - ACCENT  = the logo's mint (highlights, soft fills)
 *   - NAVY    = a deeper slate for dark sections & footer
 */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        // ---- Brand tokens (the two logo colours) ----
        primary: {
          DEFAULT: '#34495E', // logo slate — primary CTAs, links, key accents
          hover: '#2A3B4D',
        },
        accent: {
          DEFAULT: '#93CBC6', // logo mint — highlights, soft fills, tints
          hover: '#7FBEB6',
        },
        mint: '#93CBC6',       // exact logo mint
        leaf: {
          DEFAULT: '#34495E', // slate — leaf-themed CTAs match the primary
          hover: '#2A3B4D',
          soft: '#E8F3F1',    // pale mint tint
          ink: '#2A3B4D',
        },
        navy: '#26323F',       // deep slate — dark sections / footer background
        slate: '#34495E',      // logo's dark slate; deep headings on tint
        tint: '#EAF5F3',       // pale mint section backgrounds / icon tiles
        'gray-bg': '#F5F5F5',  // alternating section background
        heading: '#1E2A35',    // slate-tinted headings
        muted: '#6B7280',      // body / secondary text
      },
      fontFamily: {
        // Nunito, loaded via Google Fonts in the base layout.
        sans: ['Nunito', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        btn: '8px', // button radius per brand spec
      },
      boxShadow: {
        // Soft, layered shadows for cards.
        soft: '0 1px 2px rgba(16, 24, 40, 0.04), 0 4px 16px rgba(16, 24, 40, 0.06)',
        lift: '0 10px 30px rgba(16, 24, 40, 0.12)',
        glow: '0 10px 40px rgba(52, 73, 94, 0.20)',
        leaf: '0 12px 28px rgba(52, 73, 94, 0.22)',
      },
      maxWidth: {
        container: '1200px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-16px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
        'slide-in': 'slide-in 0.4s ease-out both',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
