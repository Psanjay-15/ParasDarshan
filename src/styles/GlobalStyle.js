import { createGlobalStyle } from 'styled-components'
import { tokens } from './theme'

const variables = Object.entries(tokens)
  .map(([name, value]) => `--${name}: ${value};`)
  .join('\n')

const GlobalStyle = createGlobalStyle`
  :root { ${variables} }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html { -webkit-text-size-adjust: 100%; background: var(--navy); }

  body {
    font-family: var(--sans);
    font-weight: 400;
    font-size: 1.0625rem;
    line-height: 1.65;
    color: var(--navy-label);
    background: var(--navy);
    -webkit-font-smoothing: antialiased;
    overflow-x: clip;
  }

  img, video, svg { display: block; max-width: 100%; }
  img { height: auto; }
  a { color: inherit; text-decoration: none; }
  ul { list-style: none; }
  button, input, select { font: inherit; color: inherit; }
  button { background: none; border: 0; cursor: pointer; }

  h1, h2, h3 { font-family: var(--caps); font-weight: 400; line-height: 1.14; text-wrap: balance; }
  p { text-wrap: pretty; }

  ::selection { background: var(--rose-2); color: var(--navy); }
  :focus-visible { outline: 2px solid var(--rose-3); outline-offset: 4px; }
  [tabindex='-1']:focus { outline: none; }

  html.lenis, html.lenis body { height: auto; }
  .lenis.lenis-stopped { overflow: clip; }
  .lenis [data-lenis-prevent] { overscroll-behavior: contain; }
`

export default GlobalStyle
