/** Mandor brand tokens (from the business card and brand board). GlobalStyle exposes them as CSS variables. */
export const tokens = {
  navy: '#0B1626',
  'navy-hi': '#16253B',
  'navy-deep': '#060D17',
  'navy-label': '#0B1F3A',
  sky: '#7FBCEA',
  haze: '#EDF6FC',
  paper: '#F5F3EF',
  cream: '#EAE7E1',
  stone: '#CDBBAE',
  'rose-1': '#F6D9C4',
  'rose-2': '#DDAE8F',
  'rose-3': '#B98163',
  'rose-4': '#8E5C43',
  warm: '#F2E7DD',
  'warm-soft': 'rgba(242, 231, 221, 0.78)',
  'ink-soft': '#4A5262',
  'line-light': 'rgba(11, 31, 58, 0.16)',
  'line-dark': 'rgba(221, 174, 143, 0.28)',
  foil: 'linear-gradient(170deg, #F6D9C4 0%, #DDAE8F 38%, #B98163 62%, #DDAE8F 80%, #F6D9C4 100%)',
  caps: "'Cinzel', 'Times New Roman', serif",
  italic: "'Cormorant Garamond', Georgia, serif",
  sans: "'Jost', system-ui, sans-serif",
  ease: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
  gutter: 'clamp(20px, 4.5vw, 72px)',
  section: 'clamp(88px, 12vw, 180px)',
}

/** Media queries. Styles are written mobile first. */
export const up = {
  sm: '@media (min-width: 600px)',
  md: '@media (min-width: 900px)',
  lg: '@media (min-width: 1200px)',
}

export const hover = '@media (hover: hover) and (pointer: fine)'
export const reducedMotion = '@media (prefers-reduced-motion: reduce)'
