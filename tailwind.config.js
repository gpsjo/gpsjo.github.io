import typography from '@tailwindcss/typography'

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx,mdx}'],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: { '2xl': '1200px' },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        surface: 'hsl(var(--surface))',
        signal: 'hsl(var(--signal))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['InterVariable', 'Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
        serif: ['Newsreader', 'Iowan Old Style', 'Georgia', 'ui-serif', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'JetBrains Mono', 'Menlo', 'Consolas', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(2.75rem, 6vw, 4.5rem)', { lineHeight: '1.02', letterSpacing: '-0.035em', fontWeight: '560' }],
        'display-lg': ['clamp(2.25rem, 4.5vw, 3.25rem)', { lineHeight: '1.06', letterSpacing: '-0.03em', fontWeight: '560' }],
        'display-md': ['clamp(1.75rem, 3vw, 2.25rem)', { lineHeight: '1.12', letterSpacing: '-0.025em', fontWeight: '560' }],
        kicker: ['0.6875rem', { lineHeight: '1', letterSpacing: '0.14em', fontWeight: '600' }],
      },
      maxWidth: {
        prose: '68ch',
        measure: '72ch',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'accordion-down': 'accordion-down 0.22s ease-out',
        'accordion-up': 'accordion-up 0.22s ease-out',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': 'hsl(var(--foreground) / 0.86)',
            '--tw-prose-headings': 'hsl(var(--foreground))',
            '--tw-prose-links': 'hsl(var(--foreground))',
            '--tw-prose-bold': 'hsl(var(--foreground))',
            '--tw-prose-quotes': 'hsl(var(--foreground))',
            '--tw-prose-code': 'hsl(var(--foreground))',
            '--tw-prose-counters': 'hsl(var(--muted-foreground))',
            '--tw-prose-bullets': 'hsl(var(--border))',
            '--tw-prose-hr': 'hsl(var(--border))',
            '--tw-prose-th-borders': 'hsl(var(--border))',
            '--tw-prose-td-borders': 'hsl(var(--border))',
            maxWidth: 'none',
            fontSize: '1.0625rem',
            lineHeight: '1.75',
            a: {
              textDecoration: 'none',
              backgroundImage: 'linear-gradient(hsl(var(--foreground) / 0.32), hsl(var(--foreground) / 0.32))',
              backgroundSize: '100% 1px',
              backgroundPosition: '0 100%',
              backgroundRepeat: 'no-repeat',
              transition: 'background-size .2s ease',
              fontWeight: '500',
            },
            'a:hover': { backgroundImage: 'linear-gradient(hsl(var(--foreground)), hsl(var(--foreground)))' },
            h2: { letterSpacing: '-0.02em', marginTop: '2.4em', fontWeight: '600' },
            h3: { letterSpacing: '-0.015em', marginTop: '1.9em', fontWeight: '600' },
            code: {
              fontWeight: '450',
              fontSize: '0.875em',
              background: 'hsl(var(--muted))',
              padding: '0.15em 0.38em',
              borderRadius: '4px',
            },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
            pre: {
              background: 'hsl(var(--surface))',
              color: 'hsl(var(--foreground) / 0.9)',
              border: '1px solid hsl(var(--border))',
              borderRadius: theme('borderRadius.lg'),
              fontSize: '0.8125rem',
              lineHeight: '1.7',
            },
            'pre code': { background: 'transparent', padding: '0' },
            blockquote: {
              fontStyle: 'normal',
              fontWeight: '400',
              borderLeftWidth: '2px',
              borderLeftColor: 'hsl(var(--foreground) / 0.35)',
            },
            'blockquote p:first-of-type::before': { content: '""' },
            'blockquote p:last-of-type::after': { content: '""' },
            table: { fontSize: '0.9375rem' },
            th: { fontWeight: '600' },
          },
        },
      }),
    },
  },
  plugins: [typography],
}
