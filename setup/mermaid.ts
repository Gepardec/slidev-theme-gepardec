import { useDarkMode } from '@slidev/client'
import { defineMermaidSetup } from '@slidev/types'

/**
 * Mermaid in brand colours, set once here so no diagram carries `style` lines
 * of its own. Grey node borders and yellow edges on the slide's own ground —
 * black, or white when the deck sets `colorSchema: light`.
 *
 * The colours are literals rather than the `--gepardec-*` tokens: Mermaid's
 * `base` theme derives its shades from these strings in JavaScript, where a
 * CSS variable is not a colour it can parse. That is also why the schema is
 * read from Slidev's `useDarkMode` rather than from the stylesheet.
 *
 * Slidev runs this setup once per page load and caches the result, so the
 * palette is fixed at load. That is exact for a deck that sets `dark` or
 * `light`; under `colorSchema: auto`, a mid-session toggle keeps the loaded
 * palette until a reload. Following the toggle live would mean a Mermaid
 * renderer of the theme's own — its own `mermaid` dependency beside Slidev's —
 * which one edge case does not pay for.
 *
 * `look`, `layout` and `flowchart` are explicit because Mermaid 12 (from
 * Slidev 53) otherwise defaults to `neo` (drop shadows), `elk` (angular edges,
 * a wider layout) and a 120 px minimum node width — and diagrams run off the
 * slide. `minNodeWidth` is a Mermaid 12 key; older versions ignore it.
 */
const dark = {
  darkMode: true,
  background: '#000000',

  // Nodes
  primaryColor: '#111111',
  primaryBorderColor: '#8a8a8a',
  primaryTextColor: '#ffffff',
  mainBkg: '#111111',
  nodeBorder: '#8a8a8a',
  nodeTextColor: '#ffffff',

  // Edges and their labels
  lineColor: '#FFC800',
  textColor: '#d6d6d6',
  edgeLabelBackground: '#000000',

  // Subgraphs
  clusterBkg: '#0a0a0a',
  clusterBorder: '#3a3a3a',

  // Sequence diagrams: messages yellow like the edges, lifelines dimmed so
  // they do not cut through the message text
  actorBkg: '#111111',
  actorBorder: '#8a8a8a',
  actorTextColor: '#ffffff',
  actorLineColor: '#3a3a3a',
  signalColor: '#FFC800',
  signalTextColor: '#d6d6d6',
}

/** The same diagram on white: black copy, the same yellow for the edges. */
const light: typeof dark = {
  darkMode: false,
  background: '#ffffff',

  primaryColor: '#f5f5f5',
  primaryBorderColor: '#8a8a8a',
  primaryTextColor: '#000000',
  mainBkg: '#f5f5f5',
  nodeBorder: '#8a8a8a',
  nodeTextColor: '#000000',

  lineColor: '#FFC800',
  textColor: '#000000',
  edgeLabelBackground: '#ffffff',

  clusterBkg: '#fafafa',
  clusterBorder: '#d0d0d0',

  actorBkg: '#f5f5f5',
  actorBorder: '#8a8a8a',
  actorTextColor: '#000000',
  actorLineColor: '#d0d0d0',
  signalColor: '#FFC800',
  signalTextColor: '#000000',
}

export default defineMermaidSetup(() => ({
  theme: 'base',
  look: 'classic',
  layout: 'dagre',
  flowchart: {
    minNodeWidth: 0,
    wrappingWidth: 200,
  },
  themeVariables: {
    ...(useDarkMode().isDark.value ? dark : light),
    fontFamily: "'Barlow Semi Condensed', system-ui, sans-serif",
    fontSize: '16px',
  },
}))
