/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple:   '#AD30C2',
          white:    '#FFFFFF',
          black:    '#000000',
          red:      '#F20404',
          gold:     '#D9D909',
          lavender: '#CEB5DD',
          // Extended tonal palette
          'purple-dark':  '#7B1F8A',
          'purple-deep':  '#4A0D57',
          'purple-light': '#D670E8',
          'night':        '#0D0014',
          'night-mid':    '#160B20',
          'gold-muted':   '#A8A807',
          'gold-bright':  '#FFFD30',
        },
      },
      fontFamily: {
        display: ['var(--font-bebas)', 'sans-serif'],
        heading: ['var(--font-playfair)', 'serif'],
        body:    ['var(--font-dm-sans)', 'sans-serif'],
        script:  ['var(--font-pacifico)', 'cursive'],
      },
      fontSize: {
        'hero':    ['clamp(4rem, 12vw, 11rem)', { lineHeight: '0.9', letterSpacing: '-0.02em' }],
        'display': ['clamp(2.5rem, 6vw, 6rem)',  { lineHeight: '0.95' }],
        'title':   ['clamp(1.5rem, 3vw, 2.5rem)',{ lineHeight: '1.1' }],
      },
      spacing: {
        'section': 'clamp(4rem, 8vw, 8rem)',
      },
      backgroundImage: {
        'noise':         "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
        'candy-gradient': 'linear-gradient(135deg, #0D0014 0%, #160B20 40%, #1A0A2E 100%)',
        'gold-shimmer':   'linear-gradient(90deg, #A8A807 0%, #D9D909 40%, #FFFD30 60%, #D9D909 80%, #A8A807 100%)',
        'purple-radial':  'radial-gradient(ellipse at 50% 0%, #AD30C2 0%, transparent 65%)',
        'red-glow':       'radial-gradient(ellipse at center, #F20404 0%, transparent 60%)',
      },
      animation: {
        'shimmer':       'shimmer 3s linear infinite',
        'float':         'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'pulse-slow':    'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow':     'spin 20s linear infinite',
        'marquee':       'marquee 25s linear infinite',
        'marquee-rev':   'marquee-rev 25s linear infinite',
        'glow-pulse':    'glow-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-16px)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-rev': {
          '0%':   { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(173, 48, 194, 0.4)' },
          '50%':      { boxShadow: '0 0 60px rgba(173, 48, 194, 0.8), 0 0 100px rgba(173, 48, 194, 0.3)' },
        },
      },
      boxShadow: {
        'neon-purple': '0 0 30px rgba(173, 48, 194, 0.6), 0 0 60px rgba(173, 48, 194, 0.2)',
        'neon-gold':   '0 0 30px rgba(217, 217, 9, 0.6), 0 0 60px rgba(217, 217, 9, 0.2)',
        'neon-red':    '0 0 30px rgba(242, 4, 4, 0.5), 0 0 60px rgba(242, 4, 4, 0.2)',
        'card-dark':   '0 24px 60px rgba(0,0,0,0.6), 0 4px 16px rgba(0,0,0,0.4)',
      },
      borderRadius: {
        'brand': '2px',
      },
    },
  },
  plugins: [],
}
