/**
 * EAE Design System — Tailwind CSS configuration.
 * Single source of truth for all design tokens.
 * Values from the official visual identity reference.
 */

/** @type {import('tailwindcss').Config} */

export const brandColors = {
  primary: '#0A192F',
  secondary: '#14B8A6',
  tertiary: '#64748B',
  neutral: '#F8FAFC',
}

export const primaryScale = {
  50: '#EFF2F6',
  100: '#DFE6ED',
  200: '#BBC6E4',
  300: '#96A5C4',
  400: '#50607A',
  500: '#3A5068',
  600: '#2C3E50',
  700: '#1E293B',
  800: '#191A1F',
  900: '#0A192F',
  950: '#050D18',
}

export const secondaryScale = {
  50: '#F0FDFA',
  100: '#CCFBF1',
  200: '#99F6E4',
  300: '#5EEAD4',
  400: '#2DD4BF',
  500: '#14B8A6',
  600: '#0D9488',
  700: '#0F766E',
  800: '#115E59',
  900: '#134E4A',
  950: '#042F2E',
}

export const tertiaryScale = {
  50: '#F8FAFC',
  100: '#F1F5F9',
  200: '#E2E8F0',
  300: '#CBD5E1',
  400: '#94A3B8',
  500: '#64748B',
  600: '#475569',
  700: '#334155',
  800: '#1E293B',
  900: '#0F172A',
  950: '#020617',
}

export const neutralScale = {
  50: '#F8FAFC',
  100: '#F1F5F9',
  200: '#E2E8F0',
  300: '#CBD5E1',
  400: '#94A3B8',
  500: '#64748B',
  600: '#475569',
  700: '#334155',
  800: '#1E293B',
  900: '#0F172A',
  950: '#020617',
}

export const statusColors = {
  error: '#B91C1C',
  success: brandColors.secondary,
}

export const semanticColors = {
  bg: {
    page: '#EEEFF1',
    surface: '#FFFFFF',
    subtle: brandColors.neutral,
    muted: '#EDEEF0',
    inverse: brandColors.primary,
  },
  ink: {
    primary: brandColors.primary,
    secondary: brandColors.tertiary,
    muted: tertiaryScale[400],
    inverse: '#FFFFFF',
    accent: brandColors.secondary,
  },
  border: {
    DEFAULT: neutralScale[200],
    subtle: neutralScale[100],
    strong: neutralScale[300],
    focus: brandColors.secondary,
  },
  action: {
    primary: brandColors.primary,
    'primary-hover': primaryScale[700],
    'primary-active': primaryScale[800],
    secondary: neutralScale[200],
    'secondary-hover': neutralScale[300],
    accent: brandColors.secondary,
    'accent-hover': secondaryScale[600],
    destructive: statusColors.error,
    'destructive-hover': '#991B1B',
    auth: '#6366F1',
    'auth-hover': '#5558E8',
  },
  auth: {
    panel: '#000000',
    input: neutralScale[50],
    link: '#6366F1',
    'link-hover': '#4F46E5',
    glass: 'rgba(26, 39, 68, 0.72)',
    'glass-border': 'rgba(255, 255, 255, 0.1)',
    quote: '#A78BFA',
  },
}

/** Exported for optional programmatic access (charts, etc.). */
export const eaeTheme = {
  brand: brandColors,
  colors: {
    primary: primaryScale,
    secondary: secondaryScale,
    tertiary: tertiaryScale,
    neutral: neutralScale,
    status: statusColors,
    semantic: semanticColors,
  },
}

export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: brandColors,
        primary: primaryScale,
        secondary: secondaryScale,
        tertiary: tertiaryScale,
        neutral: neutralScale,
        status: statusColors,
        bg: semanticColors.bg,
        ink: semanticColors.ink,
        border: semanticColors.border,
        action: semanticColors.action,
        auth: semanticColors.auth,
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        h1: ['2.25rem', { lineHeight: '1.25', letterSpacing: '-0.02em' }],
        h2: ['1.875rem', { lineHeight: '1.25', letterSpacing: '-0.02em' }],
        h3: ['1.5rem', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        h4: ['1.25rem', { lineHeight: '1.25' }],
        h5: ['1.125rem', { lineHeight: '1.25' }],
        h6: ['1rem', { lineHeight: '1.25' }],
        body: ['1rem', { lineHeight: '1.5' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5' }],
        label: ['0.875rem', { lineHeight: '1.4', letterSpacing: '0.01em' }],
        caption: ['0.75rem', { lineHeight: '1.35', letterSpacing: '0.02em' }],
      },
      spacing: {
        0.5: '0.25rem',
        1: '0.5rem',
        2: '1rem',
        3: '1.5rem',
        4: '2rem',
        5: '2.5rem',
        6: '3rem',
        8: '4rem',
        10: '5rem',
        12: '6rem',
        16: '8rem',
      },
      borderRadius: {
        sm: '0.25rem',
        md: '0.375rem',
        lg: '0.5rem',
        xl: '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgba(10, 25, 47, 0.05)',
        md: '0 4px 6px -1px rgba(10, 25, 47, 0.07), 0 2px 4px -2px rgba(10, 25, 47, 0.05)',
        lg: '0 10px 15px -3px rgba(10, 25, 47, 0.08), 0 4px 6px -4px rgba(10, 25, 47, 0.05)',
        'auth-cta': '0 8px 24px rgba(99, 102, 241, 0.4)',
        'auth-card': '0 4px 32px rgba(0, 0, 0, 0.12)',
      },
      transitionDuration: {
        fast: '150ms',
        base: '200ms',
        slow: '300ms',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'fade-out': {
          from: { opacity: '1' },
          to: { opacity: '0' },
        },
        'zoom-in': {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        'zoom-out': {
          from: { opacity: '1', transform: 'scale(1)' },
          to: { opacity: '0', transform: 'scale(0.95)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 200ms ease-out forwards',
        'fade-out': 'fade-out 150ms ease-in forwards',
        'zoom-in': 'zoom-in 200ms ease-out forwards',
        'zoom-out': 'zoom-out 150ms ease-in forwards',
      },
    },
  },
}
