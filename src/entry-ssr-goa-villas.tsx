// Build-time only: renders the /goa-villas landing page to static HTML so search
// engines get the full content and route-specific tags without running JavaScript.
// Used by scripts/prerender-goa-villas.mjs.
import { renderToString } from 'react-dom/server'
import GoaVillas from './pages/GoaVillas'

export function render() {
  return renderToString(<GoaVillas />)
}
