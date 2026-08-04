import type { Config } from 'tailwindcss';

/**
 * GLOBAL THEME — change these 3 colors and the whole site updates.
 * - BRAND        primary brand color (buttons, links, focus rings)
 * - ACCENT       secondary action color (CTAs, badges, highlights)
 * - HIGHLIGHT    tertiary color (decorative, gradients, service tags)
 *
 * The hex codes below are sampled from the brand logo at
 * `public/images/logo/logo.png` (AC Cooler on Rent):
 *   BRAND     = deep navy (#001040) — dominant "AR" mark + wordmark
 *   HIGHLIGHT = bright sky-blue (#0058B8) — gradient arc above the "A"
 *   ACCENT    = charcoal (#404040) — secondary action / dark surface
 * Also exposed: `ink` (charcoal #1A1F2A) — taken from the wordmark.
 *
 * Tints/shades are auto-derived via Tailwind's color opacity utilities.
 * Components consume them via `bg-brand`, `text-accent`, `border-highlight`.
 */
const BRAND = '#001040';      // logo "AR" / wordmark navy
const ACCENT = '#404040';     // logo charcoal secondary
const HIGHLIGHT = '#0058B8';  // logo gradient arc blue
const INK = '#1A1F2A';        // logo wordmark charcoal

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: BRAND,
          dark: '#00082A',
          light: '#0058B8',
          50: '#E8ECF5',
          100: '#C9D2E2',
          500: BRAND,
          600: '#000D32',
          700: '#00082A',
        },
        accent: {
          DEFAULT: ACCENT,
          dark: '#262626',
          50: '#F5F5F5',
          100: '#E5E5E5',
          600: '#262626',
        },
        highlight: {
          DEFAULT: HIGHLIGHT,
          dark: '#003F86',
          50: '#E6F1FB',
          100: '#C2DCF3',
          500: HIGHLIGHT,
          600: '#003F86',
        },
        // legacy aliases kept so existing component classes still resolve
        primary: { DEFAULT: BRAND, dark: '#00082A', light: '#0058B8', 50: '#E8ECF5', 100: '#C9D2E2', 500: BRAND, 600: '#000D32', 700: '#00082A', 900: '#00061F' },
        // Charcoal from the logo wordmark.
        ink: {
          DEFAULT: INK,
          dark:   '#0F131C',
          light:  '#6B7280',
          50:     '#F9FAFB',
          100:    '#F3F4F6',
          500:    '#6B7280',
          700:    INK,
          900:    '#0F131C',
        },
        secondary: { DEFAULT: HIGHLIGHT, dark: '#003F86' },
        sky: { 50: '#E6F1FB', 100: '#C2DCF3', 200: '#9BC4E8', 300: '#6BA8DC', 400: '#3892D0', 500: HIGHLIGHT, 600: '#003F86', 700: '#00306A', 800: '#002553', 900: '#001A3D' },
        cool: { 50: '#E6F1FB', 100: '#C2DCF3', 500: HIGHLIGHT, 600: '#003F86', 700: '#00306A', 900: '#001A3D' },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0,0,0,0.05)',
        md: '0 4px 6px rgba(0,0,0,0.07)',
        lg: '0 10px 25px rgba(0,0,0,0.1)',
        xl: '0 20px 40px rgba(0,0,0,0.12)',
        brand: '0 8px 20px rgba(0,16,64,0.3)',
        accent: '0 8px 20px rgba(64,64,64,0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'slide-in-right': 'slideInRight 0.5s ease-out',
        'slide-in-left': 'slideInLeft 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        shimmer: 'shimmer 2s linear infinite',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideDown: { '0%': { opacity: '0', transform: 'translateY(-20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideInRight: { '0%': { opacity: '0', transform: 'translateX(20px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        slideInLeft: { '0%': { opacity: '0', transform: 'translateX(-20px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        scaleIn: { '0%': { opacity: '0', transform: 'scale(0.95)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        shimmer: { '0%': { backgroundPosition: '-1000px 0' }, '100%': { backgroundPosition: '1000px 0' } },
        pulseSoft: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0.7' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
      },
      backgroundImage: {
        'gradient-brand': `linear-gradient(135deg, ${HIGHLIGHT} 0%, ${BRAND} 100%)`,
        'gradient-accent': `linear-gradient(135deg, ${ACCENT} 0%, ${BRAND} 100%)`,
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'shimmer-gradient': 'linear-gradient(90deg, #e6f1fb 0%, #c2dcf3 50%, #e6f1fb 100%)',
      },
    },
  },
  plugins: [],
};

export default config;