/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", // gray-300
        input: "var(--color-input)", // gray-300
        ring: "var(--color-ring)", // Golden insights
        background: "var(--color-background)", // gray-50
        foreground: "var(--color-foreground)", // gray-900
        primary: {
          DEFAULT: "var(--color-primary)", // Deep intelligence blue
          foreground: "var(--color-primary-foreground)", // white
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", // Supporting analysis blue
          foreground: "var(--color-secondary-foreground)", // white
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", // red-600
          foreground: "var(--color-destructive-foreground)", // white
        },
        muted: {
          DEFAULT: "var(--color-muted)", // gray-100
          foreground: "var(--color-muted-foreground)", // gray-600
        },
        accent: {
          DEFAULT: "var(--color-accent)", // Golden insights
          foreground: "var(--color-accent-foreground)", // gray-900
        },
        popover: {
          DEFAULT: "var(--color-popover)", // white
          foreground: "var(--color-popover-foreground)", // gray-900
        },
        card: {
          DEFAULT: "var(--color-card)", // white
          foreground: "var(--color-card-foreground)", // gray-900
        },
        surface: "var(--color-surface)", // gray-100
        success: {
          DEFAULT: "var(--color-success)", // green-600
          foreground: "var(--color-success-foreground)", // white
        },
        warning: {
          DEFAULT: "var(--color-warning)", // yellow-600
          foreground: "var(--color-warning-foreground)", // gray-900
        },
        error: {
          DEFAULT: "var(--color-error)", // red-600
          foreground: "var(--color-error-foreground)", // white
        },
        brand: {
          charcoal: "var(--color-brand-charcoal)", // Deep charcoal
          gold: "var(--color-brand-gold)", // Pure gold
          emerald: "var(--color-brand-emerald)", // Emerald success
          blue: "var(--color-brand-blue)", // Professional blue
          orange: "var(--color-brand-orange)", // Energetic orange
        },
        text: {
          primary: "var(--color-text-primary)", // gray-900
          secondary: "var(--color-text-secondary)", // gray-600
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      spacing: {
        '13': '3.25rem', // 52px - golden ratio
        '21': '5.25rem', // 84px - golden ratio
        '34': '8.5rem', // 136px - golden ratio
        '55': '13.75rem', // 220px - golden ratio
      },
      boxShadow: {
        'subtle': '0 4px 6px rgba(0, 0, 0, 0.07), 0 1px 3px rgba(0, 0, 0, 0.06)',
        'prominent': '0 20px 25px rgba(0, 0, 0, 0.15)',
        'golden': '0 4px 12px rgba(27, 54, 93, 0.08)',
        'card': '0 8px 32px rgba(255, 215, 0, 0.15)',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "pulse-glow": {
          '0%, 100%': { 
            opacity: '0.2',
            transform: 'scale(1)',
          },
          '50%': { 
            opacity: '1',
            transform: 'scale(1.02)',
          },
        },
        "flow-gold": {
          '0%': { 
            strokeDashoffset: '1000',
          },
          '100%': { 
            strokeDashoffset: '0',
          },
        },
        "neural-pulse": {
          '0%, 100%': { 
            opacity: '0.3',
            transform: 'scale(0.8)',
          },
          '50%': { 
            opacity: '0.7',
            transform: 'scale(1.2)',
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "pulse-glow": "pulse-glow 1.5s ease-in-out infinite",
        "flow-gold": "flow-gold 3s ease-in-out infinite",
        "neural-pulse": "neural-pulse 4s ease-in-out infinite alternate",
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      transitionDuration: {
        '300': '300ms',
        '600': '600ms',
      },
    },
  },
  plugins: [],
}
