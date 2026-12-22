import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { App } from './App'

// Build only (scripts/prerender.mjs): the page's HTML, so search engines and link previews that do not
// run JavaScript read the real text. An unknown path renders the not-found page.
export const render = (path: string) =>
  renderToString(
    <StrictMode>
      <QueryClientProvider client={new QueryClient()}>
        <App initialPath={path} />
      </QueryClientProvider>
    </StrictMode>
  )

export { NOT_FOUND_TITLE, ROUTES } from './routes'
